<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view @click="back_" class="text-bf fu-fs32 text-weight-500 width-120">取消</view>
					<view class="text-333 fu-fs36 text-weight-500">{{ pageTitle }}</view>
					<BenBtn :disabled="isEnter" @change="commit" title="确定"></BenBtn>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 136 + StatusBar + 'rpx' }">
			<view class="height-100 bg-white padding-right-32 padding-left-32">
				<input @input="search" v-model="keys"
					class="icons_ height-100 bg-white line-height-100 padding-left-52 text-333 fu-fs32 border-bottom"
					type="text" />
			</view>
		</view>
		<view class="padding-right-32 padding-left-32">
			<u-swipe-action :autoClose="true">
				<view class="flex align-center" v-for="(item, index) in list" :key="item.uid"
					@click="change(item, index)">
					<image v-if="item.disabled" class="width-32 height-32 " :src="BASE_STATIC_URL + 'micons.png'"
						mode="aspectFill"></image>
					<image v-if="!item.check && !item.disabled" class="width-32 height-32 " :src="BASE_STATIC_URL + 'nocheck_.png'"
						mode="aspectFill"></image>
					<image v-if="item.check && !item.disabled" class="width-32 height-32" :src="BASE_STATIC_URL + 'check_.png'"
						mode="aspectFill"></image>
					<view style="flex: 1;">
						<BenChatBox :disabled="!item.check" @changeIndex0="changeAction($event, item)" :useProp="true"
							:optionList="optionList" :name="item.nickname" :path="item.avatar" :showNum="false"
							:showTags="true" :showAction="showAction"></BenChatBox>
					</view>
				</view>
			</u-swipe-action>
		</view>
	</view>
</template>

<script>
	// import IMGS from '@/static/imgs.png';
	import BenNavigation from "@/pages/addressBook/useComponents/ben-navigation/Navigation.vue";
	import BenChatBox from '@/pages/addressBook/useComponents/ben-chatBox/index.vue';
	import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue';
	export default {
		components: {
			BenNavigation,
			BenChatBox,
			BenBtn,
		},
		data() {
			return {

				showAction: false,
				// IMGS,
				pageTitle: '设置群管理',
				id: '',
				list: [],
				listCopy: [],
				keys: '',
				optionList: [{
					text: '取消管理',
					style: {
						padding: '50rpx',
						backgroundColor: '#f56c6c'
					}
				}]
			};
		},
		onLoad(options) {
			if (options) {
				this.changeTitle(options.type);
				this.id = options.id;
				this.getList();
			}
		},
		computed: {
			isEnter() {
				let real = this.list.filter(i => {
					return i.check && !i.disabled;
				});
				if (real && real.length > 0) {
					return false;
				} else {
					return true;
				}
			}
		},
		methods: {
			async changeAction(val, item) {
				console.log(item);
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					to: item.uid,
					role: 1,
					group_id: this.id
				};
				console.log(data);
				let res = await this.$api.post(global.apiUrls.setGroupMan, data);
				console.log(res);
				this.showAction = false;
				if (res.data.code == 1) {
					this.list.map(i => {
						if (i.uid == item.uid) {
							i.disabled = false;
							i.check = false;
						}
					});
					uni.navigateBack()
				}
			},
			async commit() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let arr = [];
				this.list.map(i => {
					if (i.check && !i.disabled) {
						arr.push(i.uid);
					}
				});
				let data = {
					from: uid,
					api_token,
					to: arr.join(','),
					role: 2,
					group_id: this.id
				};
				console.log(data);
				let res = await this.$api.post(global.apiUrls.setGroupMan, data);
				console.log(res);
				if (res.data.code === '1') {
					this.$message.info('设置成功');
					setTimeout(() => {
						uni.navigateBack();
					}, 500);
				} else {
					this.$message.info(res.data.msg);
				}
			},
			async getList() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				let data = {
					from: uid,
					api_token,
					group_id: this.id,
					size: 500
				};
				let res = await this.$api.post(global.apiUrls.getAllmembers, data);
				console.log(res);
				if (res.data.code === '1') {
					res.data.data.data.map(i => {
						if (i.role >= 2) {
							i.check = true;
							i.disabled = true;
						} else {
							i.check = false;
							i.disabled = false;
						}
					});
					let real = res.data.data.data.filter(i => {
						return i.role != 3 && i.uid != uid
					});
					this.list = real;
					this.listCopy = real;
				}
			},
			changeTitle(val) {
				if (val == 1) {
					this.pageTitle = '选择好友';
				}
				if (val == 2) {
					this.pageTitle = '删除成员';
				}
				if (val == 3) {
					this.pageTitle = '设置群管理';
				}
			},
			change(val, index) {
				if (val.disabled) return;
				let flag = val.check;
				this.list[index].check = !flag;
			},
			enter() {
				console.log(this.list);
			},
			search(val) {
				if (this.keys === '') {
					this.list = this.listCopy;
					return;
				}
				let real = this.list.filter(i => {
					return i.nickname.indexOf(this.keys) !== -1;
				});
				this.list = real;
			}
		}
	};
</script>

<style>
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
