const tf = require('@tensorflow/tfjs');

class Recommender {
    constructor(stateSpace, actionSpace) {
        this.stateSpace = stateSpace;
        this.actionSpace = actionSpace;
        this.model = this.createModel();
    }

    createModel() {
        const model = tf.sequential();
        model.add(tf.layers.dense({
            inputShape: [this.stateSpace],
            units: 256,
            activation: 'relu',
            kernelRegularizer: tf.regularizers.l2({ l2: 0.01 })
        }));
        model.add(tf.layers.dropout({ rate: 0.5 }));
        model.add(tf.layers.dense({
            units: 128,
            activation: 'relu',
            kernelRegularizer: tf.regularizers.l2({ l2: 0.01 })
        }));
        model.add(tf.layers.dropout({ rate: 0.5 }));
        model.add(tf.layers.dense({
            units: 64,
            activation: 'relu',
            kernelRegularizer: tf.regularizers.l2({ l2: 0.01 })
        }));
        model.add(tf.layers.dropout({ rate: 0.5 }));
        model.add(tf.layers.dense({
            units: this.actionSpace,
            activation: 'softmax'
        }));
        model.compile({
            optimizer: tf.train.adam(0.001),
            loss: 'categoricalCrossentropy',
            metrics: ['accuracy']
        });
        return model;
    }

    async trainModel(states, actions, epochs = 80, batchSize = 16) {
        const xs = tf.tensor2d(states);
        const ys = tf.tensor2d(actions);
        await this.model.fit(xs, ys, {
            epochs: epochs,
            batchSize: batchSize,
            validationSplit: 0.2,
            callbacks: {
                onEpochEnd: (epoch, logs) => {
                    const acc = logs.acc ?? logs.accuracy ?? 0;
                    if ((epoch + 1) % 20 === 0 || epoch === 0 || epoch === epochs - 1) {
                        console.log(`Época RL: ${epoch + 1}/${epochs} - Pérdida: ${logs.loss.toFixed(4)} - Precisión: ${acc.toFixed(4)}`);
                    }
                }
            }
        });
        xs.dispose();
        ys.dispose();
    }

    predict(state) {
        const tensorState = tf.tensor2d([state]);
        const out = this.model.predict(tensorState);
        const arr = Array.from(out.dataSync());
        tensorState.dispose();
        out.dispose();
        return arr;
    }

    recommend(state, validIndices = null) {
        const qValues = this.predict(state);
        console.log('Q-Values:', qValues);
        if (Array.isArray(validIndices) && validIndices.length > 0) {
            let bestIdx = validIndices[0];
            let bestVal = -Infinity;
            validIndices.forEach((idx) => {
                if (qValues[idx] > bestVal) {
                    bestVal = qValues[idx];
                    bestIdx = idx;
                }
            });
            return { index: bestIdx, qValues };
        }
        return { index: qValues.indexOf(Math.max(...qValues)), qValues };
    }
}

module.exports = Recommender;
