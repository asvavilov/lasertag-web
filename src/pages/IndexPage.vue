<template>
  <q-page class="row items-start justify-evenly">
    <example-component
    ></example-component>
  </q-page>
</template>

<script setup lang="ts">
import ExampleComponent from 'components/ExampleComponent.vue';

defineOptions({
  name: 'IndexPage'
});
</script>
