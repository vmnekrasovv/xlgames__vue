<script setup>

	import Servers from '@/components/sections/Servers.vue'
	import Services from '@/components/sections/Services.vue'
	import DataCenters from '@/components/sections/DataCenters.vue'
	import News from '@/components/sections/News.vue'

</script>

<template>
  
  <Servers viewType="section" />
  <Services />
  <DataCenters />
  <News />
  
</template>