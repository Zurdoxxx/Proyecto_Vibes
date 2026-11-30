"""
Genera el catálogo del recomendador con 500 artículos REALES de Dim_Articulo
(los más vendidos en Hechos_Ventas, con foto real en images/), conservando las
prendas compradas por los 15 clientes reales. Excluye la línea 'Bebés e Infantil'
y productos no-moda (cosméticos, mobiliario, papelería...).
"""
import csv
import json
import os

import duckdb

BASE = 'c:/temp/h-and-m-personalized-fashion-recommendations'
P_DIR = f'{BASE}/parquet_star_schema'
IMG_DIR = f'{BASE}/images'
OUT_DIR = f'{BASE}/web_dwh_ml'
TARGET = 500

QUOTAS = {
    'Prenda Superior': 170,
    'Prenda Inferior': 110,
    'Cuerpo Completo': 60,
    'Abrigo / Exterior': 60,
    'Accesorios': 100,
}
GENDER_SHARE = {'femenino': 0.45, 'masculino': 0.35, 'unisex': 0.20}

ALLOWED_GROUPS = (
    'Prenda Superior', 'Prenda Inferior', 'Prenda de Cuerpo Completo',
    'Accesorios', 'Calzado', 'Bolsos y Mochilas', 'Trajes de Baño'
)


def image_url(code):
    sub = code[:3]
    if os.path.exists(os.path.join(IMG_DIR, sub, f'{code}.jpg')):
        return f'/hm_images/{sub}/{code}.jpg'
    return None


def tipo_prenda(grupo, tipo):
    g = (grupo or '').lower()
    t = (tipo or '').lower()
    if any(k in t for k in ['chamarra', 'chaqueta', 'abrigo', 'gabardina', 'chaleco', 'blazer', 'saco', 'parka', 'impermeable']):
        return 'Abrigo / Exterior'
    if 'cuerpo completo' in g or any(k in t for k in ['vestido', 'overol', 'enterizo', 'mono ']):
        return 'Cuerpo Completo'
    if 'inferior' in g or any(k in t for k in ['pantal', 'jeans', 'falda', 'short', 'leggings']):
        return 'Prenda Inferior'
    if any(k in g for k in ['accesorio', 'calzado', 'bolso']):
        return 'Accesorios'
    return 'Prenda Superior'


def genero(grupo_indice):
    gi = (grupo_indice or '').lower()
    if 'caballero' in gi:
        return 'masculino'
    if 'dama' in gi:
        return 'femenino'
    return 'unisex'


def flags(gi, sec, ap, col, tp):
    gi, sec, ap, col, tp = [(x or '').lower() for x in (gi, sec, ap, col, tp)]
    urbano = 1 if ('divided' in gi or 'caballero' in gi or 'denim' in sec or 'jeans' in tp
                   or 'sudadera' in tp or 'playera' in tp or 'mezclilla' in ap) else 0
    llamativo = 1 if (not any(s in ap for s in ['sólido', 'solido', 'solid'])) or any(
        c in col for c in ['rojo', 'rosa', 'amarillo', 'naranja', 'verde', 'turquesa', 'morado', 'dorado', 'plateado']) else 0
    oscuro = 1 if any(c in col for c in ['negro', 'oscuro']) else 0
    comodo = 1 if (any(k in tp for k in ['suéter', 'sudadera', 'playera', 'top', 'cárdigan', 'cardigan', 'leggings',
                                         'jogger', 'shorts', 'tenis', 'camiseta'])
                   or 'jersey' in sec or 'punto' in sec or 'básico' in sec or 'basico' in sec) else 0
    return [urbano, llamativo, oscuro, comodo]


def build_item(row):
    (a_sk, code, name, tipo, grupo, ap, color, gi, sec, desc, avg_p, units) = row
    code = str(code).zfill(10)
    img = image_url(code)
    if not img:
        return None
    tp = tipo_prenda(grupo, tipo)
    fl = flags(gi, sec, ap, color, tipo)
    return {
        'id_articulo': code,
        'articulo_sk': int(a_sk),
        'nombre': f'{name} ({tipo})',
        'prod_name_original': name,
        'categoria_dwh': grupo,
        'tipo_producto_dwh': tipo,
        'tipo_prenda': tp,
        'genero_dwh': gi,
        'genero': genero(gi),
        'seccion_dwh': sec,
        'color_dwh': color,
        'apariencia_dwh': ap,
        'urbano': fl[0], 'llamativo': fl[1], 'oscuro': fl[2], 'comodo': fl[3],
        'precio_mxn': max(199, min(2499, int(round(float(avg_p) * 18500)))),
        'unidades_vendidas_dwh': int(units),
        'imagen': img,
        'descripcion': desc or f'{name} - {tipo}',
    }


con = duckdb.connect()
print('Calculando ranking de ventas reales por artículo en Hechos_Ventas (28.8M filas)...')
allowed_sql = ','.join(f"'{g}'" for g in ALLOWED_GROUPS)
rows = con.execute(f"""
    WITH ventas AS (
        SELECT articulo_sk, AVG(precio_unitario) AS avg_p, SUM(cantidad) AS unidades
        FROM '{P_DIR}/Hechos_Ventas.parquet'
        GROUP BY articulo_sk
    )
    SELECT a.articulo_sk, a.id_articulo, a.prod_name, a.nombre_tipo_producto, a.nombre_grupo_producto,
           a.nombre_apariencia_grafica, a.nombre_grupo_color, a.nombre_grupo_indice, a.nombre_seccion,
           a.descripcion_detalle, v.avg_p, v.unidades
    FROM ventas v
    JOIN '{P_DIR}/Dim_Articulo.parquet' a ON a.articulo_sk = v.articulo_sk
    WHERE a.nombre_grupo_indice <> 'Bebés e Infantil'
      AND a.nombre_grupo_producto IN ({allowed_sql})
    ORDER BY v.unidades DESC
    LIMIT 30000
""").fetchall()
print(f'Artículos candidatos: {len(rows)}')

# Unidades vendidas de TODOS los artículos (para enriquecer los artículos de los clientes)
history = json.load(open(f'{OUT_DIR}/dwh_real_history.json', encoding='utf-8'))
units_map = {str(r[1]).zfill(10): int(r[11]) for r in rows}

catalog = {}
# 1) Conservar las prendas reales compradas por los 15 clientes + artículos destacados de la tienda
featured_codes = {
    '0108775015', '0189626001', '0445358009', '0176209023',
    '0189955076', '0118458003', '0393993002', '0382468007',
    '0203595034', '0150959011', '0241590001', '0241436001'
}
for cdata in history['clientes'].values():
    if cdata.get('id_articulo_actual'):
        featured_codes.add(str(cdata['id_articulo_actual']).zfill(10))
    for tx in cdata.get('historial_hechos_ventas', []):
        if tx.get('id_articulo'):
            featured_codes.add(str(tx['id_articulo']).zfill(10))

for item in history['catalogo']:
    code = str(item['id_articulo']).zfill(10)
    if code not in featured_codes:
        continue
    item = dict(item)
    item['tipo_prenda'] = tipo_prenda(item.get('categoria_dwh'), item.get('tipo_producto_dwh'))
    item['genero'] = genero(item.get('genero_dwh'))
    item.setdefault('unidades_vendidas_dwh', units_map.get(code, 0))
    catalog[code] = item

counts = {}
for it in catalog.values():
    key = (it['tipo_prenda'], it['genero'])
    counts[key] = counts.get(key, 0) + 1

# 2) Llenar cuotas balanceadas por tipo de prenda y género con los más vendidos
leftovers = []
for r in rows:
    if len(catalog) >= TARGET:
        break
    code = str(r[1]).zfill(10)
    if code in catalog:
        continue
    tp = tipo_prenda(r[4], r[3])
    gen = genero(r[7])
    quota = int(QUOTAS[tp] * GENDER_SHARE[gen])
    if counts.get((tp, gen), 0) >= quota:
        leftovers.append(r)
        continue
    item = build_item(r)
    if not item:
        continue
    catalog[code] = item
    counts[(tp, gen)] = counts.get((tp, gen), 0) + 1

# 3) Completar hasta 5,000 con los siguientes más vendidos
for r in leftovers:
    if len(catalog) >= TARGET:
        break
    code = str(r[1]).zfill(10)
    if code in catalog:
        continue
    item = build_item(r)
    if item:
        catalog[code] = item

catalog_list = list(catalog.values())
print(f'Catálogo final: {len(catalog_list)} artículos reales con foto')
summary = {}
for it in catalog_list:
    summary[it['tipo_prenda']] = summary.get(it['tipo_prenda'], 0) + 1
print('Por tipo de prenda:', summary)
gsum = {}
for it in catalog_list:
    gsum[it['genero']] = gsum.get(it['genero'], 0) + 1
print('Por género:', gsum)

cols = ['id_articulo', 'nombre', 'categoria_dwh', 'tipo_prenda', 'urbano', 'llamativo', 'oscuro', 'comodo',
        'precio_mxn', 'imagen', 'genero_dwh', 'color_dwh', 'apariencia_dwh', 'tipo_producto_dwh',
        'seccion_dwh', 'unidades_vendidas_dwh']
with open(f'{OUT_DIR}/prendas_catalogo.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(cols)
    for it in catalog_list:
        w.writerow([it.get(c, '') for c in cols])

# Recalcular tipo_prenda del historial de clientes con la nueva clasificación
for cdata in history['clientes'].values():
    for tx in cdata.get('historial_hechos_ventas', []):
        tx['tipo_prenda'] = tipo_prenda(tx.get('nombre_grupo_producto'), tx.get('nombre_tipo_producto'))
    if cdata.get('historial_hechos_ventas'):
        cdata['tipo_prenda_frecuente'] = cdata['historial_hechos_ventas'][0]['tipo_prenda']

history['catalogo'] = catalog_list
with open(f'{OUT_DIR}/dwh_real_history.json', 'w', encoding='utf-8') as f:
    json.dump(history, f, ensure_ascii=False, indent=1)

# Actualizar tipo_prenda en clientes_preferencias.csv
cli_path = f'{OUT_DIR}/clientes_preferencias.csv'
with open(cli_path, encoding='utf-8') as f:
    cli_rows = list(csv.DictReader(f))
    fieldnames = list(cli_rows[0].keys()) if cli_rows else []
for row in cli_rows:
    h = history['clientes'].get(str(row['cliente_sk']))
    if h and h.get('tipo_prenda_frecuente'):
        row['tipo_prenda'] = h['tipo_prenda_frecuente']
with open(cli_path, 'w', newline='', encoding='utf-8') as f:
    w = csv.DictWriter(f, fieldnames=fieldnames)
    w.writeheader()
    w.writerows(cli_rows)

# Reasignar los 3,000 comentarios sobre el catálogo ampliado
conv_path = f'{OUT_DIR}/datos_conversaciones.csv'
with open(conv_path, encoding='utf-8') as f:
    conv = list(csv.DictReader(f))
step = max(1, len(catalog_list) // max(1, len(conv)))
with open(conv_path, 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(['id', 'id_articulo', 'prenda', 'canal', 'conversacion'])
    for i, row in enumerate(conv):
        art = catalog_list[(i * step) % len(catalog_list)]
        w.writerow([row['id'], art['id_articulo'], art['nombre'], row['canal'], row['conversacion']])
print('Listo: prendas_catalogo.csv, dwh_real_history.json, clientes_preferencias.csv y datos_conversaciones.csv actualizados.')
