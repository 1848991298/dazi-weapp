<template>
  <view class="bg-f8">
    <!-- v-if="info.is_join !== -1" class="" -->
    <view>
      <!-- 聊天信息 -->
      <view></view>
      <!-- 功能区 -->
      <view
        class="padding-top-24 padding-bottom-24 bg-f8 flex align-center justify-between padding-right-32 padding-left-32">
        <!-- <image v-if="flag_ && group !== 'mes'" @click="turns" :src="BASE_STATIC_URL + 'keybord.png'"
          class="width-48 height-48" mode="aspectFill"></image> -->
        <!-- <image v-if="!flag_ && group !== 'mes'" @click="turns" src="@/static/yuyin.png"
					class="width-48 height-48" mode="aspectFill"></image> -->
        <!-- :maxlength="wordNum >= 500 ? 500 :  roleUser >= 2 ? 500 :  wordNum" -->
        <view style="position: relative;" class="margin-right-16">
          <benben-textarea :disabled="info.isDel === true || disabled" confirm-type="done" :adjustPosition="true"
            :cursorSpacing="30" @confirm="confirm" v-if="!flag_" v-model="value" count pla
            placeholder-style="font-size: 28rpx,color: #bfbfbf" :maxlength="wordNum >= 500 ? 500 :  roleUser >= 2 ? 500 :  wordNum"
            placeholder="请输入" autoHeight border="none" @focus="changeFocus" @input="changeInput" :focus="focusText"
            style="max-height: 300rpx;overflow-y: auto;overflow-x: hidden;white-space: pre-wrap;width: 450rpx;">
          </benben-textarea>
          <view v-else class="TUI-message-input-main" @longpress="handleLongPress" @touchend="handleTouchEnd"
            @touchmove="handleTouchMove" @click="handleClickPress"
            style="display: flex; justify-content: center; font-size: 32rpx; font-family: PingFangSC-Regular;">
            <text>{{ text }}</text>
          </view>
        </view>
        <view class="flex align-center">
          <!-- 礼物 -->
          <!--   <block v-if="isSJ==0 && isIos"></block>
          <image @click="GIFT" :src='STATIC_URL+"189.png"' class="width-48 height-48 margin-right-16" mode="aspectFill"
            v-else>
          </image> -->
          <!-- 表情 -->
          <image @click="EMOJI" :src="STATIC_URL + '1111.png'" class="width-48 height-48 margin-right-16"
            mode="aspectFill"></image>
          <!-- 功能 -->
          <image v-if="value === ''" @click="CONFIG" :src="STATIC_URL + '419.png'" class="width-48 height-48"
            mode="aspectFill"></image>
          <BenBtn @change="changeSendM" title="发送" v-if="value !== ''" />
        </view>
      </view>
      <!-- 表情 -->
      <view v-if="show === 'emoji'">
        <Emoji @enterEmoji="enterEmoji" />
      </view>
      <!-- 功能 -->
      <view v-if="show === 'config'" class="flex align-center justify-around margin-top-32 padding-bottom-24">
        <view class="flex flex-column align-center" @click="IMAGE">
          <image :src="STATIC_URL + '416.png'" class="width-116 height-116" mode="aspectFill"></image>
          <view class="fu-fs28 text-666 margin-top-20">照片
          </view>
        </view>
        <!-- <view class="flex flex-column align-center" @click="PHOTO">
					<image src="@/static/chat2.png" class="width-116 height-116" mode="aspectFill"></image>
					<view class="fu-fs24 text-666 margin-top-20">图片</view>
				</view> -->
        <view class="flex flex-column align-center" @click="PHOTO">
          <image :src="STATIC_URL + '417.png'" class="width-116 height-116" mode="aspectFill"></image>
          <view class="fu-fs28 text-666 margin-top-20">拍摄
          </view>
        </view>
        <view class="width-116 height-116"></view>
        <view class="width-116 height-116"></view>
        <!-- <view v-if="!group && group !== 'mes'" class="flex flex-column align-center" @click="TURN">
					<image src="@/static/chat3.png" class="width-116 height-116" mode="aspectFill"></image>
					<view class="fu-fs24 text-666 margin-top-20"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">转账
					</view>
				</view>
				<view v-if="group && group !== 'mes'" class="flex flex-column align-center" @click="BAO">
					<image src="@/static/chat5.png" class="width-116 height-116 radius-24" mode="aspectFill"></image>
					<view class="fu-fs24 text-666 margin-top-20"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">红包
					</view>
				</view>
				<view v-if="group !== 'mes'" class="flex flex-column align-center" @click="LIKE">
					<image src="@/static/chat4.png" class="width-116 height-116" mode="aspectFill"></image>
					<view class="fu-fs24 text-666 margin-top-20"
						:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">收藏
					</view>
				</view> -->
      </view>
    </view>
    <!-- <view v-else class="nog">您已被移除群聊，无法发言</view> -->
    <!-- <view class="yuing" v-if="text === '正在说话'">
      <image :src="BASE_STATIC_URL + 'yuyining.png'" class="width-100 height-100 margin-bottom-20" mode="aspectFill">
      </image>
      <view>{{ showStatusText }}</view>
    </view> -->
  </view>
</template>

<script>
  import {
    uTextarea
  } from 'uview-ui';
  import Emoji from '@/components/emoji/index.vue';
  import {
    UPLOAD_IMAGE_URL,
    BASE_STATIC_URL,
    UPLOAD_YU_URL
  } from '@/common/config.js';
  import BenBtn from '@/pages/addressBook/useComponents/ben-btn/index.vue'
  import MD5 from '../fu-fixMd5/md5.js';
  import Sparkmd5 from 'spark-md5'
  import permision from '@/js_sdk/wa-permission/permission.js'
  export default {
    components: {
      Emoji,
      BenBtn,
      uTextarea
    },
    props: {
      focusText: {
        type: Boolean,
        default: false,
      },
      isPhoto: {
        type: Number,
        default: 1
      },
      isVideo: {
        type: Number,
        default: 1
      },
      isUrl: {
        type: Number,
        default: 1
      },
      wordNum: {
        type: [Number, String],
        default: 500
      },
      disabled: {
        type: Boolean,
        default: false
      },
      group: {
        type: [Boolean, String],
        default: false
      },
      info: {
        type: Object,
        default: () => {}
      },
      roleUser: {
        type: [Number, String],
        default: 1
      },
      isAudio: {
        type: Number,
        default: 1
      },
      showChecked: {
        type: Boolean,
        default: false
      },
      isSJ: {
        type: Number,
        default: false
      },
    },
    name: 'ben-chat-input',
    data() {
      return {
        UPLOAD_IMAGE_URL,
        UPLOAD_YU_URL,
        text: '按住说话',
        showStatusText: '正在说话',
        value: '',
        show: '',
        flag_: false,
        voicePath: '',
        listenTimes: 0,
        startPoint: 0,
        canSayShow: true
      };
    },
    computed: {
      isIos() {
        // #ifndef APP-PLUS
        return false
        // #endif

        // #ifdef APP-PLUS
        return plus.os.name == "iOS"
        // #endif
      }
    },
    beforeMount() {
      this.recorderManager = uni.getRecorderManager();
      console.log(this.recorderManager);
      let self = this;
      this.recorderManager.onStop(function(res) {
        console.log('recorder stop' + JSON.stringify(res));
        console.log(self.listenTimes);
        if (self.showStatusText === '松开手指，取消发送') {
          self.listenTimes = 0
          return
        }
        if (self.listenTimes <= 0) {
          return uni.showToast({
            icon: 'error',
            title: '说话时间太短'
          });
        }

        self.voicePath = res.tempFilePath;
        let files = self.getValue(res.tempFilePath);
        let filetype = 'audio/mp3';
        let filemd5 = Sparkmd5.hashBinary(res.tempFilePath);
        let upForm = {
          filemd5,
          filesize: 1024,
          filename: files + '.mp3',
          mimeType: filetype,
          duration: self.listenTimes
        };
        console.log(upForm);
        uni.request({
          url: self.UPLOAD_YU_URL,
          data: upForm,
          header: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          method: 'POST',
          success: resRal => {
            self.listenTimes = 0;
            console.log(resRal);
            if (resRal.data.code == 200) {
              uni.uploadFile({
                url: resRal.data.data.host,
                filePath: res.tempFilePath,
                name: 'file',
                formData: resRal.data.data.aliyunData,
                success: resYu => {
                  console.log('阿里云直传返回的json字符串', resYu);
                  let obj = JSON.parse(resYu.data);
                  console.log(obj);
                  if (obj.code == 1) {
                    // 创建语音消息
                    self.$emit('createdYuYinMessage', obj.data.id);
                  }
                },
                fail: () => {
                  uni.hideLoading();
                  this.isUpl = false;
                }
              });
            }
            if (resRal.data.code == 0) {
              uni.showToast({
                title: resRal.data.msg,
                duration: 2000,
                icon: 'none'
              });
            }
            if (resRal.statusCode == 500) {
              uni.showToast({
                title: '网络异常，请稍后重试',
                duration: 2000,
                icon: 'none'
              });
            }
          },
          fail: errors => {
            self.listenTimes = 0;
            console.log(errors);
          }
        });
      });
    },
    methods: {
      changeInput(val) {
        console.log(val);
        if (val.substr(-1) === '@') {
          // this.value += ' '
          this.$emit('openCallOne')
          // if (this.value.substr(-1) == '@ ') {
          // 	this.$emit('openCallOne')
          // }
        }
      },
      changeFocus(e) {
        this.$emit('changeFocus')
      },
      getValue(url) {
        //获取最后一个/的位置
        var site = url.lastIndexOf('\/');
        //截取最后一个/后的值
        return url.substring(site + 1, url.length);
      },
      // 选中表情
      enterEmoji(val) {
        if (this.info.isDel === true) return;
        console.log(val);
        this.value += val.detail.message;
      },
      confirm(e) {
        let txtReg = /^(f|ht){1}(tp|tps):\/\/([\w-]+\.)+[\w-]+(\/[\w- ./?%&=]*)?/g
        if (txtReg.test(this.value) && !this.isUrl && Number(this.roleUser < 2)) {
          return this.$message.info('已禁止发送带有链接的消息')
        }
        if (this.info.isDel === true) return;
        this.$emit('confirm', this.value);
      },
      // 发送
      changeSendM() {
        let txtReg = /^(f|ht){1}(tp|tps):\/\/([\w-]+\.)+[\w-]+(\/[\w- ./?%&=]*)?/g
        if (txtReg.test(this.value) && !this.isUrl && Number(this.roleUser < 2)) {
          return this.$message.info('已禁止发送带有链接的消息')
        }
        if (this.info.isDel === true) return;
        this.$emit('confirm', this.value);
        this.value = ''
      },
      handleLongPress(e) {
        if (this.showChecked) {
          this.$emit('closeChoose')
        }
        if (this.info.isDel === true) return;
        if (!this.isAudio && Number(this.roleUser < 2)) {
          this.$message.info('已禁止发送语音')
          return
        }
        if (!this.canSayShow) return
        this.startPoint = e.touches[0]
        this.text = '正在说话'
        this.showStatusText = '正在说话';
        // console.log(this.recorderManager);
        this.recorderManager.start({
          duration: 600000,
          // 录音的时长，单位 ms，最大值 600000（10 分钟）
          sampleRate: 44100,
          // 采样率
          numberOfChannels: 1,
          // 录音通道数
          encodeBitRate: 192000,
          // 编码码率
          format: 'mp3' // 音频格式，选择此格式创建的音频消息，可以在即时通信 IM 全平台（Android、iOS、微信小程序和Web）互通
        });
        // this.setTimer = setTimeout(() => {
        // 	this.startPoint = e.touches[0]
        // 	this.text = '正在说话'
        // }, 1000)
        clearInterval(this.timer);
        this.timer = setInterval(() => {
          this.listenTimes++;
        }, 1000);
      },
      handleClickPress() {
        if (this.info.isDel === true) return;
        if (!this.canSayShow) return
        this.text = '按住说话';
        clearInterval(this.timer);
        this.listenTimes = 0;
        uni.showToast({
          icon: 'error',
          title: '说话时间太短'
        });
      },
      // 录音时的手势上划移动距离对应文案变化
      handleTouchMove(e) {
        if (this.text === '正在说话') {
          if (this.startPoint.clientY - e.touches[e.touches.length - 1].clientY > 100) {
            this.showStatusText = '松开手指，取消发送';
          } else {
            this.showStatusText = '正在说话';
          }
        }
      },

      // 手指离开页面滑动
      handleTouchEnd() {
        if (this.info.isDel === true) return;
        this.text = '按住说话';
        clearInterval(this.timer);
        if (this.showStatusText === '松开手指，取消发送') {
          this.recorderManager.stop();
          return
        }
        this.recorderManager.stop();
      },
      // 语音切换
      turns() {
        // 多选状态处理
        if (this.showChecked) {
          this.$emit('closeChoose');
        }
        if (this.info.isDel === true) return;
        if (this.disabled) return
        this.flag_ = !this.flag_;
        if (this.flag_) {
          this.isPerssion()
        }


      },
      // 判断麦克风权限是否开启
      isPerssion() {
        let env = uni.getSystemInfoSync().platform
        if (env === 'android') {
          permision.requestAndroidPermission('android.permission.RECORD_AUDIO').then((e) => {
            if (e === -1) {
              this.canSayShow = false
              uni.showToast({
                title: '您已经永久拒绝录音权限，请在应用设置中手动打开',
                icon: 'none',
              })
            } else if (e === 0) {
              this.canSayShow = false
              uni.showToast({
                title: '您拒绝了录音授权',
                icon: 'none',
              })
            } else if (e === 1) {
              this.canSayShow = true
            } else {
              this.canSayShow = false
              uni.showToast({
                title: '授权返回值错误',
                icon: 'none',
              })
            }
          }).catch((err) => {
            this.canSayShow = false
            uni.showToast({
              title: '拉起录音授权失败',
              icon: 'none',
            })
          })
        } else if (env === 'ios') {
          // if (permision.judgeIosPermission("record")) {
          // 	this.canSayShow = true
          // } else {
          // 	this.canSayShow = false
          // 	uni.showToast({
          // 		title: '您拒绝了录音授权，请在应用设置中手动打开',
          // 		icon: 'none',
          // 	})
          // }
          this.canSayShow = true
        }
      },
      BAO() {
        uni.showToast({
          title: '暂不支持',
          icon: 'none'
        })
        return
        if (this.info.isDel === true) return;
        this.$emit('toRedBao');
      },
      TURN() {
        uni.showToast({
          title: '暂不支持',
          icon: 'none'
        })
        return
        if (this.info.isDel === true) return;
        this.$emit('changeTurn');
      },
      LIKE() {
        if (this.info.isDel === true) return;
        this.$emit('changeLike');
      },
      async PHOTO() {
        if (!this.isPhoto && Number(this.roleUser < 2)) {
          this.$message.info('已禁止发送图片')
          return
        }
        // #ifndef H5
        if (plus.os.name == "Android") {
          let result1 = await this.$store.dispatch("requestPermissions",
            'CAMERA')
          if (result1 !== 1) return
          let result2 = await this.$store.dispatch("requestPermissions",
            'READ_EXTERNAL_STORAGE')
          if (result2 !== 1) return
        }
        // #endif

        if (this.info.isDel === true) return;
        if (this.disabled) return
        let that = this;
        uni.chooseImage({
          count: 6, //默认9
          sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
          sourceType: ['camera'], //相机拍摄选择
          success: function(res) {
            that.$emit('changePhoto', res.tempFilePaths);
          }
        });
      },
      PHOTOOLD() {
        if (!this.isVideo && Number(this.roleUser < 2)) {
          this.$message.info('已禁止发送视频')
          return
        }
        if (this.info.isDel === true) return;
        let that = this;
        uni.chooseVideo({
          sourceType: ['camera', 'album'],
          maxDuration: 15,
          compressed: false,
          success(res) {
            console.log(res)
            uni.showLoading({
              title: '开始....'
            })
            let filetype = 'video/mp4';
            let files = that.getValue(res.tempFilePath)
            let filemd5 = Sparkmd5.hashBinary(res.tempFilePath);
            let upForm = {
              filemd5,
              filesize: res.size,
              filename: files + '.mp4',
              mimeType: filetype,
              duration: parseInt(Number(res.duration))
            };
            uni.request({
              url: that.UPLOAD_YU_URL,
              data: upForm,
              header: {
                'Content-Type': 'application/x-www-form-urlencoded'
              },
              method: 'POST',
              success: resRal => {
                uni.hideLoading()
                console.log(resRal);
                uni.showLoading({
                  title: '上传中'
                })
                if (resRal.data.code == 200) {
                  uni.uploadFile({
                    url: resRal.data.data.host,
                    filePath: res.tempFilePath,
                    name: 'file',
                    formData: resRal.data.data.aliyunData,
                    success: resYu => {
                      console.log('阿里云直传返回的json字符串', resYu);
                      let obj = JSON.parse(resYu.data);
                      console.log(obj);
                      if (obj.code == 1) {
                        uni.hideLoading()
                        // 创建视频消息
                        that.$emit('createdVideoMessage', obj.data
                          .id);
                      }
                    },
                    fail: (error) => {
                      console.log(error);
                    }
                  });
                } else if (resRal.data.code == 304) {
                  uni.hideLoading()
                  that.$emit('createdVideoMessage', resRal.data.data.id);
                } else {
                  uni.hideLoading()
                  uni.showToast({
                    title: resRal.data.msg,
                    duration: 2000,
                    icon: 'none'
                  });
                }
              },
              fail: errors => {
                uni.hideLoading()
                console.log(errors);
              }
            });


          }
        })
      },
      async IMAGE() {
        if (!this.isPhoto && Number(this.roleUser < 2)) {
          this.$message.info('已禁止发送图片')
          return
        }
        // #ifndef H5
        if (plus.os.name == "Android") {
          let result1 = await this.$store.dispatch("requestPermissions",
            'CAMERA')
          if (result1 !== 1) return
          let result2 = await this.$store.dispatch("requestPermissions",
            'READ_EXTERNAL_STORAGE')
          if (result2 !== 1) return
        }
        // #endif

        if (this.info.isDel === true) return;
        if (this.disabled) return
        let that = this;
        uni.chooseImage({
          count: 6, //默认9
          sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
          sourceType: ['album'], //从相册选择
          success: function(res) {
            that.$emit('changePhoto', res.tempFilePaths);
          }
        });
      },
      CLOSE() {
        this.show = '';
      },
      GIFT() {
        if (this.showChecked) {
          this.$emit('closeChoose');
        }
        if (this.info.isDel === true) return;
        if (this.disabled) return
        let {
          show
        } = this;
        this.$emit('wantToGift', true);
      },
      EMOJI() {
        if (this.showChecked) {
          this.$emit('closeChoose');
        }
        if (this.info.isDel === true) return;
        if (this.disabled) return
        let {
          show
        } = this;
        if (show === 'emoji') {
          this.show = '';
        } else {
          this.show = 'emoji';
        }
        this.$emit('wantToGift', false);
      },
      CONFIG() {
        if (this.showChecked) {
          this.$emit('closeChoose');
        }
        // if (this.showChecked) return
        if (this.info.isDel === true) return;
        if (this.disabled) return
        this.$emit('getMessage');
        let {
          show
        } = this;
        if (show === 'config') {
          this.show = '';
        } else {
          this.show = 'config';
        }
        this.$emit('wantToGift', false);
      },
      // 清空输入框
      clearInput() {
        this.value = '';
      }
    }
  };
</script>

<style lang="scss">
  page {
    background: #efefef;

    .TUI-message-input-main {
      background-color: #fff;
      flex: 1;
      height: 78rpx;
      border-radius: 5rpx;
      display: flex;
      align-items: center;
    }

    .yuing {
      width: 300rpx;
      height: 300rpx;
      background: #ccc;
      border-radius: 12rpx;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      position: absolute;
      bottom: 200rpx;
      left: calc(50% - 150rpx);
      top: calc(50% - 150rpx);
    }

    .nog {
      font-size: 28rpx;
      color: #999;
      text-align: center;
      height: 100rpx;
      background-color: #f8f8f8;
      border-radius: 12rpx 12rpx 0 0;
      line-height: 100rpx;
    }
  }
</style>
