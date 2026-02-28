<template>
	<view class="cu-form-group">
		<!-- 上传视频 -->
		<view class="grid grid-square flex-sub grid02" style="width: 180rpx;height: 180rpx;" :class="['col-' + col]">
			<view class="bg-img  " style="width: 180rpx;height: 180rpx;" v-if='isUpl'>
				<block v-if='videoList.src'>
					<!-- poster='' 封面图 -->
					<!-- <video :src="videoList.src" class="video"> -->
					<image src="/static/hanniu/redio.png" style="width: 180rpx;height: 180rpx;" @tap='previewVideo(videoList.src)'></image>
					<video :src="videoList.src" class="video" style="display: none;" id='myVideo' @fullscreenchange='fullscreenchange'></video>
					</video>
					<view class="cu-tag bg-red" v-if="!videoList.loading || videoList.loading == '100%'" @tap.stop="DelVideo">
						<text class="cuIcon-close"></text>
					</view>
				</block>
				<view class="progress-mask flex justify-center align-center padding-lr-sm" v-if='!videoList.src || !isUpl'>
					<view class="cu-progress bg-mask round xs">
						<view class="bg-white" :style="{ width: videoList.loading }"></view>
					</view>
				</view>
			</view>
			<image src="/static/hanniu/download.png" style="width: 180rpx;height: 190rpx;" @tap='chooseVideo' v-if="!isUpl||id"></image>
		</view>

	</view>
</template>

<script>
	/**
	 * @description 视频组件
	 * */
	import {
		UPLOAD_VIDEO_URL
	} from "@/common/config.js";
	import md5 from '@/common/oss/md5.js';
	export default {
		props: {

			col: {
				type: [Number, String],
				default: 4,
			},
			video: {
				type: String,
				default () {
					return '';
				},
			},
			id: {
				type: String,
				default () {
					return '';
				},
			},
		},
		data() {
			return {
				cameraList: [{
						value: 'back',
						name: '后置摄像头',
						checked: 'true'
					},
					{
						value: 'front',
						name: '前置摄像头'
					},
				],
				videoUrl: UPLOAD_VIDEO_URL,
				videoList: {
					src: this.video,
					error: true,
					loading: '0%'
				},
				isUpl: false,
				cameraIndex: 0,
				temp: '',
			};
		},
		watch: {
			video() {
				if (this.video) {
					console.log(this.video)
					// this.videoUrl = this.video;
					setTimeout(() => {
						this.videoList.src = this.video;
						this.videoList.loading = "100%";
						this.videoList.error = false;
						this.isUpl = true;
					}, 300)
				}
			}
		},
		computed: {},
		methods: {
			previewVideo(val) {
				// 获取 video 上下文 videoContext 对象
				this.videoContext = uni.createVideoContext('myVideo');
				// 进入全屏状态
				this.videoContext.requestFullScreen(0);
				setTimeout(function() {
					uni.createVideoContext('myVideo').play(); //开始视频播放事件
				}, 500)
			},
			// 退出全屏时视频暂停
			fullscreenchange() {
				uni.createVideoContext('myVideo').pause(); //暂停视频播放事件
				uni.createVideoContext('myVideo').seek(0);
			},
			// 删除视频
			DelVideo() {
				console.log("删除视频: ");
				this.videoList.src = '',
				this.videoList.loading = '0%'
				this.isUpl = false;
				this.$emit("change", {});
			},

			getValue(url) {
				//获取最后一个/的位置
				var site = url.lastIndexOf("\/");
				//截取最后一个/后的值
				return url.substring(site + 1, url.length);
			},
			// 上传视频
			chooseVideo(data) {
				uni.chooseVideo({
					maxDuration: 30,
					count: 1,
					camera: this.cameraList[this.cameraIndex].value,
					sourceType: ['album', 'camera'],
					success: (responent) => {
						console.log("uni.chooseVideo: ", responent);
						this.isUpl = true
						let videoFile = responent.tempFilePath;
						let filename = '',
							filetype = '';
						// #ifdef H5
						filename = responent.name,
						filetype = responent.tempFile.type;
						// #endif
						// #ifdef APP-PLUS
						filename = this.getValue(responent.tempFilePath), // DOTO需要处理切割url拿到文件名
						filetype = 'video/' + responent.tempFilePath.split('.')[1];
						console.log('filename filetype', filename, filetype);
						// #endif
						let filemd5 = md5(filename);
						uni.request({
							url: 'http://test11.decodeserver.cn/api/m15973/5f432f5063d66', //TODO 更换接口域名
							data: {
								filemd5: filemd5,
								filesize: responent.size, // 文件大小
								filename: filename,
								mimeType: filetype,
								duration: parseInt(responent.duration),
							},
							header: {
								'custom-header': 'hello' //自定义请求头信息
							},
							method: "POST",
							success: (res1) => {
								console.log('上传视频后台接口返回的信息', res1);
								// code=304时返回文件信息，
								// code=200时返回阿里云直传地址和表单对象，
								let obj = res1.data;
								if (res1.data.code == 304) {
									this.videoList.src = res1.data.data.path;
									this.videoList.loading = '100%';
									this.$emit("change", obj.data);
								}


								if (res1.data.code == 200) {
									const uploadTask = uni.uploadFile({
										url: obj.data.host,
										filePath: videoFile,
										name: "file",
										formData: obj.data.aliyunData,
										success: (res) => {
											console.log('阿里云直传返回的json字符串', res);
											uni.hideLoading();
											let obj = JSON.parse(res.data);
											obj.file = videoFile;
											let videoUrls = JSON.parse(res.data)
											console.log('阿里云直传返回的数据对象', obj);
											this.videoList.src = obj.data.path;
											console.log("this.videoList: ", this.videoList);
											this.videoList.loading = '100%';
											if (obj.code == 1) {
												this.$emit("change", obj.data);
											}





											// let videoUrls = res.data //百度支持
											// this.imagesUrlPath = this.imagesUrlPath.concat(videoUrls.result.filePath);
											// this.src = videoUrls.result.filePath; //微信
											// this.src = videoUrls.result.filePath;  //头条
										},
										fail: () => {
											uni.hideLoading();
											this.isUpl = false
										}
									})
									uploadTask.onProgressUpdate((res) => {
										this.videoList.loading = res.progress + "%";
									});
								}
								if(res1.data.code == 0) {
									uni.showToast({
										title: res1.data.msg,
										duration: 2000,
										icon: "none"
									});
								}
								if(res1.statusCode == 500) {
									uni.showToast({
										title: "网络异常，请稍后重试",
										duration: 2000,
										icon: "none"
									});
								}
							},
							fail: err => {
								console.log("err: ", err);
								uni.showToast({
									title: "网络异常，请稍后重试",
									duration: 2000,
									icon: "none"
								});
							}
						});
					}
				})
			},
			uploadAliyun(obj) {
				const uploadTask = uni.uploadFile({
					url: obj.host,
					filePath: '',
					name: "file",
					formData: obj.aliyunData,
					success: (res) => {
						console.log("直传会到: ", res);
						uni.hideLoading();
						if (res.code == 200) {

						}
					},
					fail: () => {
						uni.hideLoading();
						this.isUpl = false
					}
				})
			}
		},
	};
</script>
<style lang="scss" scoped>
	.progress-mask {
		position: absolute;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.6);
		z-index: 10;
	}

	.cu-form-group {
		padding: 0;
		margin-right: 20rpx;
		width: 180rpx;
		height: 180rpx;
	}


	/* .cu-tag{
  z-index: 99;
} */
	/* .video {
    width: 200rpx;
    height: 200rpx;
  }

  .grid02 {
    height: 240rpx;
  }

  .grid02.col-4.grid-square>uni-view {
    width: 240rpx;
    height: 240rpx;
  }

  .grid02.col-4.grid-square>.solids02 {
    width: 240rpx;
    height: 240rpx;
  }
  .uni-video-video {
    width: 240rpx;
    height: 240rpx;
  } */
</style>
