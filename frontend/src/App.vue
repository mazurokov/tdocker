<template>
  {{ data?.message }}
  <HelloWorld />
</template>
<script setup>
import { ref } from 'vue'
import HelloWorld from './components/HelloWorld.vue'
let data = ref({})
const fetchData = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/hello')
    const responseData = await response.json()
    console.log(responseData)
    data.value = responseData
  } catch (error) {
    console.error('Error fetching data:', error)
  }
}
fetchData()
</script>

