<template>
  <q-page>
    <div class="container">
			<div class="select">
				<select v-model="item" size="5" style="overflow: hidden;">
          <option v-for="(option, id) of options" :key="option.date" :value="id">{{ option.text }}</option>
        </select>
			</div>
			<div class="up">
				<button @click="changeItem(-1)">&uarr;</button>
			</div>
			<div class="down">
				<button @click="changeItem(1)">&darr;</button>
			</div>
			<div class="map">
        {{ options[item] }}
			</div>
		</div>
  </q-page>
</template>

<script setup lang="ts">
  import { ref } from 'vue';

  const item = ref();
  const options = ref<any[]>([]);

  function changeItem(dir: number) {
    if ((item.value <= 0 && dir === -1) || (item.value >= options.value.length - 1 && dir === 1)) {
      return;
    }
    item.value += dir;
  }

  function buildSelect(items: any) {
    const opts = [];
    for (const item of items) {
      const time = new Date(item.date * 1000);
      const text = `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}:${time.getSeconds().toString().padStart(2, '0')}`;
      item.text = text;
      opts.push(item);
    }
    options.value = opts;
  }

  async function initMap(items: any[]) {
    const minLng = items.reduce((acc: { longitude: number; }, cur: { longitude: number; }) => {
      return cur.longitude < acc.longitude ? cur : acc;
    });
    const maxLng = items.reduce((acc: { longitude: number; }, cur: { longitude: number; }) => {
      return cur.longitude > acc.longitude ? cur : acc;
    });
    const minLat = items.reduce((acc: { latitude: number; }, cur: { latitude: number; }) => {
      return cur.latitude < acc.latitude ? cur : acc;
    });
    const maxLat = items.reduce((acc: { latitude: number; }, cur: { latitude: number; }) => {
      return cur.latitude > acc.latitude ? cur : acc;
    });
    const bounds = [
      [minLng.longitude, maxLat.latitude],
      [maxLng.longitude, minLat.latitude]
    ];
    console.log(bounds);
  }

  fetch('/ronin/geo/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
  }).then(r => {
    return r.json();
  }).then(items => {
    buildSelect(items);
    initMap(items);
  });
</script>

<style>
  .container {
    display: grid;
    grid-template-columns: 2fr 1fr;
    grid-template-rows: 1fr 1fr 4fr;
    gap: 0px 0px;
    grid-auto-flow: row;
    grid-template-areas:
      "select up"
      "select down"
      "map map";
  }
  .select { grid-area: select; }
  .up { grid-area: up; }
  .down { grid-area: down; }
  .map { grid-area: map; }

  .container, .select select {
    width: 100%;
    height: 100%;
  }
  .up button, .down button { width: 100%; height: 100%; font-size: 2em; }
</style>
