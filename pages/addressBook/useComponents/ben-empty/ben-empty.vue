<template>
	<view class="flex flex-column align-center" :style="{marginTop: marginTop}">
		<view class="emptyBg width-440 height-328">

		</view>
		<view class="margin-top-16 text-666 fu-fs28">
			暂无数据
		</view>
	</view>
</template>

<script>
	export default {
		name:"ben-empty",
		props:{
			marginTop:{
				type: String,
				default: '200rpx'
			}
		},
		data() {
			return {

			};
		}
	}
</script>

<style lang="scss">
.emptyBg{
	// background: url($backUrl+'home/emptyData.png') no-repeat;
	background-size: cover;
}
</style>
