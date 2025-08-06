<script setup>

  import {defineProps} from 'vue'

  const props = defineProps({
    dedicated: {
      type: Object,
      required: true
    }
  })

  console.log(props.dedicated.cpu)

</script>

<template>
 <tr>
   <td>{{ props.dedicated.cpu }}</td>
    <td>{{ props.dedicated.serverType }}</td>
    <td>{{ props.dedicated.memory }}</td>
    <td>{{ props.dedicated.hardDrive}}</td>
    <td>{{ props.dedicated.country }}</td>
    <td>{{ props.dedicated.startingPrice}}</td>
    <td><button class="button">Order now</button></td>
 </tr>
</template>