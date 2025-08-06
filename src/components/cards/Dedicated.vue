<script setup>

  import {defineProps} from 'vue'

  defineProps({
    dedicated: {
      type: Object,
      required: true
    }
  })

</script>

<template>
 <tr>
   <td>{{ dedicated.cpu }}</td>
    <td>{{ dedicated.serverType }}</td>
    <td>{{ dedicated.memory }}</td>
    <td>{{ dedicated.hardDrive}}</td>
    <td>{{ dedicated.country }}</td>
    <td>{{ dedicated.startingPrice}}</td>
    <td><button class="button">Order now</button></td>
 </tr>
</template>