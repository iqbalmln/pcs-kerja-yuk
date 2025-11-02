<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<script setup lang="ts">
import { Bar, Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  type ChartOptions,
  type ChartData
} from 'chart.js'
import { ref, onMounted } from 'vue'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement)

const rawData = [
  { id: 14, name: 'building.create' },
  { id: 16, name: 'building.delete' },
  { id: 15, name: 'building.edit' },
  { id: 13, name: 'building.index' },
  { id: 33, name: 'dashboard.index' },
  { id: 18, name: 'energy.create' },
  { id: 20, name: 'energy.delete' },
  { id: 19, name: 'energy.edit' },
  { id: 17, name: 'energy.index' },
]

const categoryCounts: Record<string, number> = {}
const subCounts: Record<string, number> = {}
const perCategorySub: Record<string, Record<string, number>> = {}

rawData.forEach(item => {
  const [catRaw, actionRaw] = item.name.split('.')
  const category = catRaw!.charAt(0).toUpperCase() + catRaw!.slice(1)
  const sub = actionRaw!.charAt(0).toUpperCase() + actionRaw!.slice(1)

  categoryCounts[category] = (categoryCounts[category] || 0) + 1
  subCounts[sub] = (subCounts[sub] || 0) + 1

  perCategorySub[category] = perCategorySub[category] || {}
  perCategorySub[category][sub] = (perCategorySub[category][sub] || 0) + 1
})

const categories = Object.keys(categoryCounts)
const subKeys = Object.keys(subCounts)

const colors: Record<string, string> = {
  Create: '#10b981',
  Delete: '#ef4444',
  Edit: '#f59e0b',
  Index: '#3b82f6',
  default: '#94a3b8',
}
const colorFor = (key: string) => colors[key] || colors.default

const stackedDatasets = subKeys.map(sub => ({
  label: sub,
  backgroundColor: colorFor(sub),
  data: categories.map(cat => perCategorySub[cat]?.[sub] || 0),
}))

const barData = ref<ChartData<'bar'>>({
  labels: categories,
  datasets: stackedDatasets,
})

const barOptions = ref<ChartOptions<'bar'>>({
  responsive: true,
  interaction: { intersect: false, mode: 'index' },
  plugins: {
    legend: { position: 'bottom' },
  },
  scales: {
    x: { stacked: true },
    y: { stacked: true, beginAtZero: true, ticks: { precision: 0 } },
  },
})

const subLabels = Object.keys(subCounts)
const subValues: number[] = subLabels.map(k => subCounts[k] ?? 0)
const subColors = subLabels.map(k => colorFor(k))

const donutData = ref<ChartData<'doughnut'>>({
  labels: subLabels,
  datasets: [
    {
      data: subValues,
      backgroundColor: subColors,
      borderWidth: 2,
      borderColor: '#fff',
    },
  ],
})

const donutOptions = ref<ChartOptions<'doughnut'>>({
  responsive: true,
  plugins: {
    legend: { position: 'bottom' },
    tooltip: {
      callbacks: {
        label: (ctx: any) => {
          const val = ctx.raw
          const total = subValues.reduce((a, b) => a + b, 0)
          const pct = ((val / total!) * 100).toFixed(1)
          return `${ctx.label}: ${val} (${pct}%)`
        },
      },
    },
  },
})

onMounted(() => {
  console.table({ categoryCounts, subCounts, perCategorySub })
})
</script>

<template>
  <div class="w-full grid grid-cols-1 gap-6 lg:grid-cols-2">
    <div class="bg-white shadow-md rounded-2xl p-4">
      <h2 class="font-semibold text-sm mb-2">(a) Sub-kategori per Kategori</h2>
      <Bar :data="barData" :options="barOptions" />
    </div>

    <div class="bg-white shadow-md rounded-2xl p-4">
      <h2 class="font-semibold text-sm mb-2">(b) Total per Sub-kategori</h2>
      <Doughnut :data="donutData" :options="donutOptions" />
    </div>
  </div>
</template>
