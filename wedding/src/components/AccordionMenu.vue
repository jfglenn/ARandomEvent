<template>
  <div class="faq-accordion">
    <h2 style="padding:5%;color:white">faqs</h2>
    <div
      class="accordion-item"
      v-for="(item, index) in items"
      :key="index"
    >
      <button
        class="accordion-question"
        @click="toggle(index)"
      >
        <label>{{ item.question }}</label>
        <span class="arrow" >{{ isOpen(index) ? "-" : "+" }}</span>
      </button>

      <transition name="accordion">
        <div
          v-show="isOpen(index)"
          class="accordion-answer"
          ref="answers"
        >
          <p>{{ item.answer }}</p>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  name: "FaqAccordion",
  props: {
    items: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      openIndexes: [],
    };
  },
  methods: {
    toggle(index) {
      if (this.isOpen(index)) {
        this.openIndexes = this.openIndexes.filter(i => i !== index);
      } else {
        this.openIndexes = [];
        this.openIndexes.push(index);
      }
    },
    isOpen(index) {
      return this.openIndexes.includes(index);
    },
  },
};
</script>

<style scoped>
.faq-accordion {
  max-width: 600px;
  margin: 0 auto;
  font-family: "JHandwriting";
  background-color: var(--clr-taylor);
  border-radius: 2%;
  color: white;
}

.accordion-item {
  /* border-bottom: 1px solid #ddd; */
}

.accordion-question {
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  outline: none;
  font-size: 1.1em;
  padding: 1em;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: none 0.3s ease;
}

.accordion-question:hover {
  /* background-color: #f9f9f9; */
}

.arrow {
  transition: transform 0.3s ease;
}

.arrow.open {
  transform: rotate(180deg);
}

/* Smooth toggle animation */
.accordion-answer {
  overflow: hidden;
  padding: 0 1em;
}

/* Transition behavior */
.accordion-enter-active,
.accordion-leave-active {
  transition: max-height 0.4s ease, opacity 0.4s ease;
}

.accordion-enter,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}

.accordion-enter-to,
.accordion-leave {
  max-height: 200px; /* adjust for content size */
  opacity: 1;
}
</style>
