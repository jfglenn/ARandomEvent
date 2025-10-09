<template>
  <div class="faq-accordion">
    <h2 style="padding:5%;color:var(--clr-bella2)">faqs</h2>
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
        
        // Replace with just this:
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
/* Accordion Container */
.faq-accordion {
  /* max-width: 600px; */
  margin: 0 auto;
  padding: 1em;
  font-family: "JHandwriting";
  background-color: var(--clr-dark-beige);
  border-radius: 8px;
  color: var(--clr-bella2);
}

/* Accordion Buttons */
.accordion {
  background-color: var(--clr-light-bege);
  color: var(--clr-bella2);
  cursor: pointer;
  padding: 18px;
  width: 100%;
  border: none;
  outline: none;
  font-size: 15px;
  transition: background-color 0.4s ease;
}

/* Individual Question Section */
.accordion-question {
  width: 100%;
  background: none;
  border: none;
  outline: none;
  font-size: 1.1em;
  padding: 1em;
  cursor: pointer;
  display: grid;
  grid-template-columns: 10fr 1fr;
  align-items: center;
  margin: 2%;
  transition: background-color 0.3s ease;
  text-align:left;
}

.accordion-question label, .accordion-question span {
  font-family: "JHandwriting";
  color: var(--clr-bella2)
}

/* Accordion Answer Text */
.accordion-answer {
  padding: 0 18px;
  background-color: var(--clr-dark-beige);
  overflow: hidden;
}

.accordion-answer p {
  margin: 1em;
  line-height: 1.5;
  text-align: left;
}

/* Arrow Rotation */
.arrow {
  transition: transform 0.2s ease;
}

.arrow.open {
  transform: rotate(180deg);
}

/* Transition Animations */
.accordion-enter-active,
.accordion-leave-active {
  transition: max-height 0.3s ease, opacity 0.3s ease;
}

.accordion-enter,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}

.accordion-enter-to,
.accordion-leave {
  max-height: 500px; /* large enough to accommodate any content */
  opacity: 1;
}

</style>

<!-- 
<template>
  <div class="accordion-container">
    <h2>Accordion</h2>

    <div v-for="(section, index) in sections" :key="index">
      <button
        class="accordion"
        :class="{ active: activeIndex === index }"
        @click="toggle(index)"
      >
        {{ section.title }}
      </button>
      <div
        class="panel"
        v-show="activeIndex === index"
      >
        <p>{{ section.content }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Accordion",
  data() {
    return {
      activeIndex: null,
      sections: [
        {
          title: "Section 1",
          content:
            "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
        {
          title: "Section 2",
          content:
            "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        },
        {
          title: "Section 3",
          content:
            "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        },
      ],
    };
  },
  methods: {
    toggle(index) {
      this.activeIndex = this.activeIndex === index ? null : index;
    },
  },
};
</script>

<style scoped>
.accordion {
  background-color: #eee;
  color: #444;
  cursor: pointer;
  padding: 18px;
  width: 100%;
  border: none;
  text-align: left;
  outline: none;
  font-size: 15px;
  transition: 0.4s;
}

.active,
.accordion:hover {
  background-color: #ccc;
}

.panel {
  padding: 0 18px;
  background-color: white;
  overflow: hidden;
}
</style> -->
