<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#E4903F">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view></view>
					<view></view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40"></view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }"></view>
		<view>
			<view class="flex flex-column align-center text-weight-500 justify-center" style="color: #191919;">
				<image :src="BASE_STATIC_URL + 'times.png'" class="width-90 height-90 " style="border-radius: 12rpx;" mode="aspectFill"></image>
				<view class="margin-top-30 margin-bottom-30">{{type === 'me' && status == 0 ? '等待对方收款' : status == 0 ? '待你收款' : status == 3 ? '已退回' : '已收款'}}</view>
				<view class="fu-fs90">¥ {{ money }}</view>
			</view>
		</view>
		<view class="margin-right-30 margin-left-30 border-top margin-top-60 padding-top-20  text-999  flex justify-between">
			<view class="flex-shrink">转账时间</view>
			<view class="flex-shrink">{{ timesT(Number(time))  }}</view>
		</view>

		<view v-if="status == 0 && type !== 'me'" @click="enterM" class="text-white radius-10 width-200 height-80 ps" style="text-align: center;line-height: 80rpx;background-color: #E4903F;">收款</view>
		<view v-if="status == 0" class="texts">{{type === 'me' ? '一天内对方未收款，将退还给您。' : '一天内未确认，将退还给对方。'}}</view>
	</view>
</template>

<script>
import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
import { parseTime } from '@/common/utils/utils.js';
export default {
	components: {
		BenNavigation,
		BenChatBox,
		BenBtn
	},
	data() {
		return {
			order_sn: '',
			money: '',
			time: '',
			status: '',
			type: ''
		};
	},
	onLoad(options) {
		if (options) {
			this.money = options.money;
			this.order_sn = options.order_sn;
			this.time = options.time;
			this.status = options.status
			this.type = options.type
		}
	},
	methods: {
		timesT(val) {
			return parseTime(val);
		},
		async enterM() {
			let res = await this.$api.post(global.apiUrls.enterGetMoney, { order_sn: this.order_sn });
			console.log(res);
			if (res.data.code == 1) {
				this.$message.info('已收款');
				setTimeout(() => {
					uni.navigateBack()
				},300)
			} else {
				this.$message.info(res.data.msg);
			}
		},
		parseTime(time, cFormat) {
			if (arguments.length === 0 || !time) {
				return null;
			}
			const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}';
			let date;
			if (typeof time === 'object') {
				date = time;
			} else {
				if (typeof time === 'string') {
					if (/^[0-9]+$/.test(time)) {
						// support "1548221490638"
						time = parseInt(time);
					} else {
						// support safari
						// https://stackoverflow.com/questions/4310953/invalid-date-in-safari
						time = time.replace(new RegExp(/-/gm), '/');
					}
				}

				if (typeof time === 'number' && time.toString().length === 10) {
					time = time * 1000;
				}
				date = new Date(time);
			}
			const formatObj = {
				y: date.getFullYear(),
				m: date.getMonth() + 1,
				d: date.getDate(),
				h: date.getHours(),
				i: date.getMinutes(),
				s: date.getSeconds(),
				a: date.getDay()
			};
			const time_str = format.replace(/{([ymdhisa])+}/g, (result, key) => {
				const value = formatObj[key];
				// Note: getDay() returns 0 on Sunday
				if (key === 'a') {
					return ['日', '一', '二', '三', '四', '五', '六'][value];
				}
				return value.toString().padStart(2, '0');
			});
			return time_str;
		}
	}
};
</script>

<style>
page {
	background-color: #fff !important;
}
.ps {
	position: fixed;
	bottom: 120rpx;
	left: calc(50% - 100rpx);
}
.texts {
	width: 100%;
	text-align: center;
	position: fixed;
	bottom: 60rpx;
	color: #999;
	font-size: 28rpx;
}
.icons_ {
	position: relative;
}

.icons_::before {
	content: '';
	display: inline-block;
	width: 48rpx;
	height: 48rpx;
	background: url($backUrl+'gs_.png') no-repeat;
	background-size: cover;
	position: absolute;
	top: 24rpx;
	left: 0rpx;
}
</style>
