// Tailored feed engine, for Node (tests, evaluation). The userscript gets the
// same files joined in order: features, profile, infer, rank, compose, watch, discover.
module.exports = {
  features: require('./features.js'),
  profile: require('./profile.js'),
  infer: require('./infer.js'),
  rank: require('./rank.js'),
  compose: require('./compose.js'),
  watch: require('./watch.js'),
  discover: require('./discover.js'),
};
