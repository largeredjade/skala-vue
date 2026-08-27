import { defineStore } from 'pinia'

export const useActivityStore = defineStore('activity', {
  state: () => ({
    selectedActivity: '산책',
  }),
  getters: {
    activityLabel: (state) => `${state.selectedActivity} 활동`,
  },
  actions: {
    setActivity(activity) {
      const activityList = ['산책', '러닝', '자전거']

      if (activityList.includes(activity)) {
        this.selectedActivity = activity
      }
    },
  },
})
