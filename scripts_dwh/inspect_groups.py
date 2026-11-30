import duckdb
p = 'c:/temp/h-and-m-personalized-fashion-recommendations/parquet_star_schema/Dim_Articulo.parquet'
for r in duckdb.sql(f"select nombre_grupo_indice, count(*) from '{p}' group by 1 order by 2 desc").fetchall():
    print(r)
print('---')
for r in duckdb.sql(f"select nombre_grupo_producto, count(*) from '{p}' group by 1 order by 2 desc").fetchall():
    print(r)
