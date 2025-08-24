class DQNAgent {
  constructor() {
    this.qTable = {};
    this.memory = [];
    this.gamma = 0.95;
    this.epsilon = 1.0;
    this.epsilonMin = 0.01;
    this.epsilonDecay = 0.995;
    this.learningRate = 0.01;
    this.actionSize = 28;
    this.batchSize = 32;
    this.maxMemorySize = 1000;
    this.categories = ['Math', 'Science', 'Geography', 'History', 'Language Arts', 'Physical Education', 'Coding'];
    this.levels = ['Beginner', 'Intermediate', 'Advanced', 'Mastered'];
    this.initializeBasicQTable();
  }

  initializeBasicQTable() {
    this.categories.forEach((category, catIdx) => {
      this.levels.forEach((level, lvlIdx) => {
        const state = this.createBasicState(category, level);
        const stateKey = this.getStateKey(state);
        if (!this.qTable[stateKey]) {
          this.qTable[stateKey] = Array(this.actionSize).fill(0);
        }
        if (lvlIdx > 0) {
          const prevLevelAction = catIdx * this.levels.length + (lvlIdx - 1);
          this.qTable[stateKey][prevLevelAction] = 0.5;
        }
      });
    });
  }

  createBasicState(category, level) {
    const levelValues = {
      'Beginner': 0.25,
      'Intermediate': 0.5,
      'Advanced': 0.75,
      'Mastered': 1.0
    };
    const state = Array(7).fill(0);
    state[this.categories.indexOf(category)] = levelValues[level];
    return state;
  }

  getStateKey(state) {
    const normalizedState = state.map(val => {
      if (typeof val === 'number') {
        return Math.round(val * 10) / 10;
      }
      return val;
    });
    return normalizedState.join('|');
  }

  getRandomAction() {
    const randomCat = Math.floor(Math.random() * this.categories.length);
    const randomLvl = Math.floor(Math.random() * this.levels.length);
    return randomCat * this.levels.length + randomLvl;
  }

  recommendAction(state) {
    const stateKey = this.getStateKey(state);
    if (!this.qTable[stateKey]) {
      this.qTable[stateKey] = Array(this.actionSize).fill(0);
    }
    if (Math.random() <= this.epsilon) {
      return this.getRandomAction();
    }
    const maxQ = Math.max(...this.qTable[stateKey]);
    const bestActions = this.qTable[stateKey]
      .map((q, index) => q === maxQ ? index : -1)
      .filter(index => index !== -1);
    return bestActions.length > 0 
      ? bestActions[Math.floor(Math.random() * bestActions.length)]
      : this.getRandomAction();
  }

  remember(state, action, reward, nextState) {
    this.memory.push({ state, action, reward, nextState });
    if (this.memory.length > this.maxMemorySize) {
      this.memory.shift();
    }
  }

  trainBatch() {
    if (this.memory.length < this.batchSize) return;
    const batch = [];
    for (let i = 0; i < this.batchSize; i++) {
      const randomIndex = Math.floor(Math.random() * this.memory.length);
      batch.push(this.memory[randomIndex]);
    }
    batch.forEach(({ state, action, reward, nextState }) => {
      const stateKey = this.getStateKey(state);
      const nextStateKey = this.getStateKey(nextState);
      if (!this.qTable[stateKey]) this.qTable[stateKey] = Array(this.actionSize).fill(0);
      if (!this.qTable[nextStateKey]) this.qTable[nextStateKey] = Array(this.actionSize).fill(0);
      const currentQ = this.qTable[stateKey][action];
      const maxNextQ = Math.max(...this.qTable[nextStateKey]);
      const targetQ = reward + this.gamma * maxNextQ;
      this.qTable[stateKey][action] = currentQ + this.learningRate * (targetQ - currentQ);
    });
    if (this.epsilon > this.epsilonMin) {
      this.epsilon *= this.epsilonDecay;
    }
  }
}

module.exports = DQNAgent;