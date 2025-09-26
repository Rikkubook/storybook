<template>
  <button type="button" :class="classes" class="cursor-pointer max-w-[240px]" @click="onClick" :style="style">
    {{ text }}
    <span v-show="hasNumber" class="storybook-button-number">2</span>
  </button>
</template>

<script setup>
import { computed } from 'vue';

import './button.css';

const props = defineProps({
  text: {
    type: String,
    required: false,
  },
  hasNumber: {
    type: Boolean,
    default: false,
  },
  primary: {
    type: String,
    default: 'default',
    validator: (value) => {
      return ['default', 'secondary', 'outline'].includes(value);
    },
  },
  size: {
    type: String,
    default: 'large',
    validator: (value) => {
      return ['small', 'large'].includes(value);
    },
  },
});

const emit = defineEmits(['click']);

const classes = computed(() => ({
  'storybook-button': true,
  [`storybook-button--${props.primary}`]: true,
  [`storybook-button--${props.size}`]: true,
}));

const onClick = () => {
  emit('click');
};

</script>
