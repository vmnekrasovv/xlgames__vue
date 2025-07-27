<script setup>

  const props = defineProps({
    dataCentersFeature: {
      type: Object,
      required: true
    },
  })

  console.log(props.dataCentersFeature)

</script>

<template>

  <div class="data-centers-features__item">
    {{ dataCentersFeature.text }}
  </div>

</template>
