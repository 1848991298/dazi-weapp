<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view>设置备注</view>
					<view></view>
					<view class="text-333 fu-fs28 text-weight-400 position-absolute right-40">
						<BenBtn @change="commit" :disabled="form.nickname === '' || form.nickname === optionsName"
							title="完成" />
					</view>
				</view>
			</template>
		</BenNavigation>
		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 96 + StatusBar + 'rpx' }"></view>
		<view :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' :'fu-fs40']"
			class="padding-right-32 padding-left-32 height-64 bg-ef line-height-64 text-333 fu-fs24">备注名</view>
		<view class="bg-white"><input
				:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' :'fu-fs40']"
				placeholder="请输入备注" maxlength="12" v-model="form.nickname"
				class="height-100  line-height-100 padding-left-32 fu-fs32 text-333" type="text" /></view>
		<!-- <view class="padding-right-32 padding-left-32 height-64 bg-ef line-height-64 text-333 fu-fs24">标签</view>
		<view class="height-100 bg-white padding-left-32" @click="toTags">
			<view v-if="hasNames.length <= 0">添加标签对联系人进行分类</view>
			<view class="flex flex-wrap margin-top-10">
				<view v-for="(item, index) in hasNames" :key="index" class="padd_ margin-right-16 margin-bottom-10">{{ item }}</view>
			</view>
		</view> -->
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
				form: {
					from: '',
					api_token: '',
					to: '',
					nickname: '',
					optionsName: '',
					hasNames: []
				}
			};
		},
		onLoad(options) {
			if (options) {
				this.form.to = options.id;
				this.optionsName = options.nickname;
				this.form.nickname = options.nickname;
				this.hasNames = options.names.split(',');
			}
		},
		methods: {
			toTags() {
				let str = this.hasNames.join(',')
				uni.navigateTo({
					url: `/pages/addressBook/components/giveUserTag/index?names=${str}&id=${this.form.to}`
				});
			},
			async commit() {
				let {
					api_token,
					uid
				} = this.$store.state.WSURL;
				this.form.api_token = api_token;
				this.form.from = uid;
				let res = await this.$api.post(global.apiUrls.setRemark, this.form);
				console.log(res);
				if (res.data.code === '1') {
					this.$store.commit('UPDATE_USER_CHANGE_NICK', {
						to: this.form.to,
						name: this.form.nickname
					})
					this.$store.dispatch('setMyFriendsLsit', this.$store.state.WSURL)
					uni.$emit('update');
					uni.navigateBack({
						delta: 1
					});
				} else {
					this.$message.info(res.data.msg)
				}
			}
		}
	};
</script>

<style>
	.padd_ {
		padding: 10rpx;
		border-radius: 12rpx;
		background-color: rgb(88, 190, 107, 0.1);
		width: fit-content;
		color: rgb(88, 190, 107, 1);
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
