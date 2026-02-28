<template>
	<view>
		<BenNavigation :onlyLogo="false" :onlyTitle="false" background="#F9F9F9">
			<template>
				<view
					class="fu-fs36 text-333 text-weight-500 flex justify-between align-center padding-top-20 padding-right-32 padding-left-32 padding-bottom-20">
					<view><text class="cuIcon-back" @click="back_"></text></view>
					<view class="text-333 fu-fs28 text-weight-400">{{ type == 0 ? '修改昵称' : '修改群名称' }}</view>
					<view></view>
				</view>
			</template>
		</BenNavigation>

		<view class="bg-white padding-bottom-24" :style="{ paddingTop: 112 + StatusBar + 'rpx' }"></view>
		<view class="flex flex-column align-center margin-bottom-48">
			<view v-if="type == 0" class="text-333 fu-fs32"
				:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' : 'fu-fs40']">昵称修改后，只会在当前群聊展示
			</view>
			<view v-if="type == 0" class="text-333 fu-fs32"
				:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' : 'fu-fs40']">群内成员可见</view>
		</view>
		<view class="flex justify-center">
			<view class="flex align-center position-relative">
				<image :src="img" class="width-80 height-80 radius-10" mode=""></image>
				<input v-model="form.nickname"
					:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']" type="text"
					maxlength="12" class=" padding-left-24 fu-fs28 height-80 width-590 radius-16 margin-left-16"
					style="background: #f6f6f6;" />
				<view class="clear_" @click="form.nickname = ''" :style="{ background: `url(${BASE_STATIC_URL + 'checkno.png'}) no-repeat`}"></view>
			</view>
		</view>
		<view @click="commit" :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs32' : 'fu-fs40']"
			class="fu-fs32 text-white width-370 height-80 btns_ radius-16 height-80 line-height-80 "
			style="text-align: center;background-color: #58BE6B;">
			确定
		</view>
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
					group_id: '',
					nickname: '',
					img: ''
				},
				type: 1
			};
		},
		onLoad(options) {
			if (options) {
				this.form.group_id = options.id;
				this.form.nickname = options.name;
				this.type = options.type;
				let {
					api_token,
					uid,
					user_info
				} = this.$store.state.WSURL;
				this.form.from = uid;
				this.form.api_token = api_token;
				this.img = this.$store.state.userInfo.head_img;
			}
		},
		methods: {
			async commit() {
				if (this.type == 1) {
					// 修改群名称
					let {
						from,
						api_token,
						group_id
					} = this.form;
					let data = {
						from,
						api_token,
						group_id,
						name: this.form.nickname
					};
					let res = await this.$api.post(global.apiUrls.updateGroupInfo, data);
					console.log(res);
					if (res.data.code === '1') {
						this.$message.info('修改成功');
						uni.$emit('updateGroupName', data.name);
						// 通知更新store中群名称改变
						let gObj = {
							id: group_id,
							name: this.form.nickname
						};
						// this.$store.commit('UPDATE_GROUP_NAME', gObj)
						setTimeout(() => {
							uni.navigateBack();
						}, 500);
					} else {
						this.$message.info(res.data.msg);
					}
					return;
				}
				// 修改我的昵称
				let res = await this.$api.post(global.apiUrls.setGroupMyName, this.form);
				console.log(res);
				if (res.data.code === '1') {
					this.$message.info('修改成功');
					uni.$emit('updateMyName', this.form.nickname);
					setTimeout(() => {
						uni.navigateBack();
					}, 500);
				} else {
					this.$message.info(res.data.msg);
				}
			}
		}
	};
</script>

<style>
	page {
		background: #fff;
	}

	.btns_ {
		position: absolute;
		bottom: 40rpx;
		left: calc(50% - 185rpx);
	}

	.clear_ {
		width: 40rpx;
		height: 40rpx;
		position: absolute;
		right: 24rpx;
		top: 20rpx;
		/* background: url($backUrl+'clears.png') no-repeat; */
		background-size: cover;
	}
</style>
