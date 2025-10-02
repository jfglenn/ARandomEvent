<template>
  <div>
    <p class="countdown">
      {{ timeLeft.months }} months,
      {{ timeLeft.weeks }} weeks,
      {{ timeLeft.days }} days,
      {{ timeLeft.hours }} hours,
      {{ timeLeft.minutes }} minutes,
      {{ timeLeft.seconds }} seconds
    </p>
    <!-- <p v-else>
      Time’s up!
    </p> -->
  </div>
</template>

<script>
export default {
  name: "Countdown",
  props: {
    targetDate: {
      type: String, // ISO format string "YYYY-MM-DDTHH:mm:ss"
      required: true
    }
  },
  data() {
    return {
      interval: null,
      timeLeft: null
    };
  },
  mounted() {
    this.calculateTimeLeft();
    this.interval = setInterval(this.calculateTimeLeft, 1000);
  },
  beforeDestroy() {
    clearInterval(this.interval);
  },
  methods: {
    calculateTimeLeft() {
      const now = new Date();
      const end = new Date(this.targetDate);

      if (now >= end) {
        this.timeLeft = null;
        clearInterval(this.interval);
        return;
      }

      let months = 0;
      let temp = new Date(now);

      // Count full months until just before end
      while (true) {
        const next = new Date(temp);
        next.setMonth(next.getMonth() + 1);
        if (next <= end) {
          months++;
          temp = next;
        } else {
          break;
        }
      }

      // Remaining milliseconds
      let diff = end - temp;

      const seconds = Math.floor(diff / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);
      const weeks = Math.floor(days / 7);

      this.timeLeft = {
        months,
        weeks,
        days: days % 7,
        hours: hours % 24,
        minutes: minutes % 60,
        seconds: seconds % 60
      };
    }
  }
};
</script>

<style scoped>
.countdown {
  font-size:2rem;
  font-weight: bold;
  color: white;
  width: 100%
}
</style>
