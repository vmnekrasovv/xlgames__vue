<script setup>

  import {defineProps} from 'vue'

  defineProps({
    vps: {
      type: Object,
      required: true
    }
  })

</script>

<template>
 <tr>
   <td>{{ vps.cpu }}</td>
    <td>{{ vps.cores }}</td>
    <td>{{ vps.memory }}</td>
    <td>{{ vps.hardDrive}}</td>
    <td>{{ vps.country }}</td>
    <td>{{ vps.startingPrice}}</td>
    <td><button class="button">Order now</button></td>
 </tr>
</template>