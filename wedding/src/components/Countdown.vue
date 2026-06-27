<template>
  <div>
    <span>{{ countdownText }}</span>
  </div>
</template>

<script>
export default {
  name: "CountdownTimer",
  props: {
    // target date as string (ISO format recommended) or Date object
    targetDate: {
      type: [String, Date],
      required: true
    }
  },
  data() {
    return {
      now: new Date(),
      timer: null
    };
  },
  computed: {
    countdownText() {
      const target = new Date(this.targetDate);
      const diff = target.getTime() - this.now.getTime();

      if (diff <= 0) {
        return "The big day is here!";
      }

      const seconds = Math.floor(diff / 1000) % 60;
      const minutes = Math.floor(diff / (1000 * 60)) % 60;
      const hours   = Math.floor(diff / (1000 * 60 * 60)) % 24;
      const days    = Math.floor(diff / (1000 * 60 * 60 * 24));

      return `${days}d ${hours}h ${minutes}m ${seconds}s left until the big day!`;
    }
  },
  mounted() {
    this.timer = setInterval(() => {
      this.now = new Date();
    }, 1000);
  },
  beforeDestroy() {
    clearInterval(this.timer);
  }
};
</script>
<style>

@media (max-width: 430px) { /* iPhone 14 pro max */


}
</style>

<!-- <template>
  <div>
    <p v-if="timeLeft" class="countdown">
      {{ timeLeft.months }} months,
      {{ timeLeft.weeks }} weeks,
      {{ timeLeft.days }} days,
      {{ timeLeft.hours }} hours,
      {{ timeLeft.minutes }} minutes,
      {{ timeLeft.seconds }} seconds
    </p>
    <p v-else>
      Time’s up!
    </p>
  </div>
</template>

<script>
export default {
  name: "Countdown",
  props: {
    targetDate: {
      type: String,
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
    this.updateCountdown();
    this.interval = setInterval(this.updateCountdown, 1000);
  },
  beforeDestroy() {
    clearInterval(this.interval);
  },
  methods: {
    updateCountdown() {
      const now = new Date();
      const end = new Date(this.targetDate);

      if (now >= end) {
        this.timeLeft = null;
        clearInterval(this.interval);
        return;
      }

      let months = 0;
      let temp = new Date(now);

      // Count full months until just before the target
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

      // Remaining milliseconds after removing full months
      let diff = end - temp;

      const totalSeconds = Math.floor(diff / 1000);
      const seconds = totalSeconds % 60;
      const totalMinutes = Math.floor(totalSeconds / 60);
      const minutes = totalMinutes % 60;
      const totalHours = Math.floor(totalMinutes / 60);
      const hours = totalHours % 24;
      const totalDays = Math.floor(totalHours / 24);
      const weeks = Math.floor(totalDays / 7);
      const days = totalDays % 7;

      this.timeLeft = {
        months,
        weeks,
        days,
        hours,
        minutes,
        seconds
      };
    }
  }
};
</script>

<style scoped>
.countdown {
  /* font-size:2rem; */
  font-weight: bold;
  color: white;
  width: 100%
}
</style> -->
