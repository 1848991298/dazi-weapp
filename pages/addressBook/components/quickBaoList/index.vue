<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#d84f42">
			<template>
				<view class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view></view>
					<view></view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40">···</view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }"></view>
		<view>
			<view class="flex align-center text-weight-500 justify-center" style="color: #191919;">
				<image :src="quickGet.avatar" class="width-50 height-50 margin-right-10" style="border-radius: 12rpx;" mode="aspectFill"></image>
				<view>{{ quickGet.nickname }} 发出的红包</view>
			</view>
			<view class="fu-fs28 margin-top-20" style="color: #999;width: 100%;text-align: center;">{{ redInfo.description }}</view>
		</view>
		<view class="border-bottom margin-top-60 padding-left-36 text-999 padding-bottom-12">
			<view class="">已领取 {{ logsList.length }}/{{ redInfo.number }}个，共{{ allM }}/{{ redInfo.money }}元</view>
		</view>
		<view class="">
			<BenChatBox
				:showNum="false"
				v-for="(item, index) in logsList"
				:key="index"
				:path="item.avatar"
				:name="item.nickname"
				:desc="parseTime(item.receive_time, '{h}:{i}')"
				:timeText="item.money + '元'"
				:showMaxText="maxlog.uid === item.uid ? true : false"
			>
       <!-- #showMaxText="scope" -->
			<template v-if="redInfo.status == 1">
				<view class="flex align-center margin-top-10">
					<image :src="BASE_STATIC_URL + 'guans.png'" class="width-30 height-30" mode="aspectFill"></image>
					<view style="color: #EDA050;">
						手气最佳
					</view>
				</view>
			</template>
			</BenChatBox>
		</view>
		<view class="texts">未领取的红包，将于24小时后发起退款</view>
	</view>
</template>

<script>
import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';

export default {
	components: {
		BenNavigation,
		BenChatBox,
		BenBtn
	},
	data() {
		return {
			quickGet: {},
			keywords: '', // 关键字
			logsList: [], // 红包领取记录
			allM: 0, // 已被领取的钱
			redInfo: {}, // 红包信息
			maxlog: {} // 运气王
		};
	},
	onLoad(options) {
		if (options) {
			uni.showLoading({
				title: '加载中',
				mask: true
			})
			this.getList(options.id);
		}
	},
	methods: {
		async getList(id) {
			let { api_token, uid } = this.$store.state.WSURL;
			let data = {
				from: uid,
				api_token,
				msgid: id
			};
			let res = await this.$api.post(global.apiUrls.getBaoDetailsList, data);
			console.log(res);
			uni.hideLoading()
			if (res.data.code === '1') {
				this.logsList = res.data.data.logs;
				this.quickGet = res.data.data.anchor;
				this.maxlog = res.data.data.maxlog;
				this.redInfo = res.data.data.red;
				let num = 0;
				res.data.data.logs.map(i => {
					num += Number(i.money);
				});
				this.allM = num.toFixed(2);
				uni.hideLoading()
			} else {
				this.$message.info(res.data.msg)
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
