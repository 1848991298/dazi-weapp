<template>
	<!-- .native.stop -->
	<view @click.stop="change" class="send_btn flex align-center justify-center"
		:style="{background: disabled ? '#eee' : background,color:disabled ? '#aaa' :  color,fontSize: size,margin:margin,textAlign:'center'}">
		{{title}}
	</view>
</template>

<script>
	export default {
		name: 'ben-btn',
		props: {
			title: {
				type: String,
				default: '按钮'
			},
			background: {
				type: String,
				default: '#1B8BFA'
			},
			color: {
				type: String,
				default: '#fff'
			},
			size: {
				type: String,
				default: '28rpx'
			},
			margin: {
				type: String,
				default: '0'
			},
			disabled: {
				type: Boolean,
				default: false
			}
		},
		methods: {
			change() {
				if (this.disabled) return
				this.$emit('change')
			}
		}
	}
</script>

<style>
  .send_btn{
    width: 120rpx;
    height: 60rpx;
    border-radius: 12rpx;
  }
</style>
