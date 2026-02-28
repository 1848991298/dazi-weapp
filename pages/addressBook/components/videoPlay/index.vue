<template>
	<view>
		<video :autoplay="true" style="width: 100%;height: 100vh;position: fixed;top: 0;left: 0;" :src="url"></video>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				url: ''
			}
		},
		onLoad() {
			this.url = uni.getStorageSync('localVideo')
		},

	}
</script>

<style>
</style>
