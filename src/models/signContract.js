export default {
  namespace: 'signContract',

  state: {
    signContract: {},
  },
  reducers: {
    saveIndexeTopInfo(state, action) {
      return {
        ...state,
        signContract: action.payload,
      };
    },
  },
};
