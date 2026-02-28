<template>
	<view style="height: 100vh;">
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view class="text-bf fu-fs32 text-weight-500 width-90" @click="backs_">取消</view>
					<view class="">发红包</view>
					<view class="text-333 fu-fs28 text-weight-500 fu-fs36 width-90"></view>
				</view>
			</template>
		</BenNavigation>
		<view class=" padding-bottom-24" :style="{ paddingTop: 96 + StatusBar + 'rpx' }"></view>
		<view class="flex flex-column align-center">
			<view
				class="padding-left-32 padding-right-32 height-108 width-686 bg-white radius-16 flex justify-between align-center">
				<view class="flex align-center">
					<image :src="BASE_STATIC_URL + 'ping.png'" class="width-40 height-40" mode="aspectFill"></image>
					<view class="text-333 fu-fs32 margin-left-16 flex-shrink">总金额</view>
				</view>
				<view class="flex align-center">
					<input @input="changeMoney" confirm-type="done" v-model="form.money" placeholder="0.00"
						style="text-align: right;" class="margin-right-20" type="number" />
					<view class="text-333 fu-fs32">元</view>
				</view>
			</view>
			<view
				class="padding-left-32 padding-right-32 height-108 width-686 bg-white radius-16 flex justify-between align-center margin-top-32 margin-bottom-32">
				<view class="flex align-center">
					<image :src="BASE_STATIC_URL + 'bao.png'" class="width-40 height-40" mode="aspectFill"></image>
					<view class="text-333 fu-fs32 margin-left-16 flex-shrink">红包个数</view>
				</view>
				<view class="flex align-center">
					<input @input="changeNum" v-model="form.number" placeholder="填写个数" style="text-align: right;"
						class="margin-right-20" type="number" />
					<view class="text-333 fu-fs32">个</view>
				</view>
			</view>

			<input v-model="form.description" maxlength="24" placeholder="请输入" type="text"
				class="padding-left-32 padding-right-32 height-108 width-686 bg-white radius-16" />
			<view class="margin-top-126 flex flex-column align-center">
				<view class="flex align-center">
					<view class="text-333 fu-fs50 text-weight-500 margin-right-10 margin-top-16">¥</view>
					<view class="text-333  text-weight-500" style="font-size: 80rpx;">
						{{ form.money === '' || form.money === 0 ? '0.00' : form.money }}
					</view>
				</view>
				<view @click="intos" class="height-80 line-height-80 width-370 radius-16 text-white margin-top-40"
					style="background: #EA745D;text-align: center;">塞钱进红包</view>
			</view>
		</view>
	</view>
</template>

<script>
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	export default {
		components: {
			BenNavigation
		},
		data() {
			return {
				money: '',
				form: {
					chat_type: 2,
					description: '恭喜发财，大吉大利',
					money: '',
					number: '',
					groupId: ''
				}
			};
		},
		onLoad(options) {
			if (options) {
				this.groupId = options.id;
			}
		},
		methods: {
			backs_() {
				uni.redirectTo({
					url: `/pages/addressBook/components/chatRealGroup/index?type=group&group_id=${this.groupId}&id=GRP-${this.groupId}`
				})
			},
			intos() {
				console.log(this.form);
				let {
					number,
					money,
					description
				} = this.form;
				console.log(number)
				if (money === '' || Number(money) <= 0) {
					this.$message.info('请输入金额');
					return;
				}
				if (number === '' || Number(number) <= 0) {
					this.$message.info('请输入红包个数');
					return;
				}
				if (Number(number) > this.$store.state.groupMembersList.length) {
					this.$message.info('红包个数超过群成员数量');
					return
				}
				uni.redirectTo({
					url: `/pages/addressBook/components/payPwd/index?money=${money}&number=${number}&description=${description}&id=${this.groupId}`
				});
			},
			changeNum(val) {
				let nums = this.$store.state.groupMembersList.length
				console.log(nums)
				setTimeout(() => {
					this.form.number = Number(val.detail.value.replace(/[^0-9]/g, ''))
				}, 0)
				return
				// if(val.detail.value > nums) {
				// 	setTimeout(() => {
				// 		this.$message.info('数量不能超过群成员数')
				// 		this.form.number = nums
				// 	},0)
				// } else {
				// 	setTimeout(() => {
				// 		this.form.number = Number(val.detail.value.replace(/[^0-9]/g, ''))
				// 	},0)
				// }
				// console.log(this.form.number)
			},
			changeMoney(val) {
				setTimeout(() => {
					this.form.money = val.detail.value.replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');
				}, 500)
			}
		}
	};
</script>

<style>
	page {
		background: #f9f9f9;
	}

	.sea_ {
		position: relative;
	}

	.sea_::before {
		content: '';
		display: inline-block;
		width: 24rpx;
		height: 24rpx;
		/* background: url($backUrl+'my/search-icon.png') no-repeat; */
		background-size: cover;
		position: absolute;
		top: 24rpx;
		left: 240rpx;
	}
</style>
