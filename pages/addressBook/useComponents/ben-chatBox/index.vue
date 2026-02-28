<template>
  <u-swipe-action-item :show="showAction" :index="sessionId" :name="sessionId"
    :options="useProp ? optionList : backList" :disabled="disabled" :autoClose="false" @click="changeAction">
    <view v-if="!DIY" class="flex justify-between padding-top-24 " @click="change"
      :style="{ borderBottom: outLine ? '1px solid #eeeeee' : '0', background: top ? '#E8E9E8' : '#fff',paddingLeft:UpaddingLeft }">
      <view class="position-relative margin-right-24">
        <!-- 单聊头像 -->
        <image v-if="pathList.length <= 0" :src="path" class="width-92 height-92 radius-92"
          mode="aspectFill"></image>
        <!-- 群聊头像合并 -->
        <view v-else
          class="flex justify-around align-center width-92 height-92 radius-10 margin-right-24 bg-white margin-bottom-10"
          :style="{ background: top ? '#fff' : '#eee', 'flex-wrap': 'wrap', padding: '6rpx', overflow: 'hidden' }">
          <image v-for="(item, index) in pathList" :key="index" :src="item" mode="aspectFill"
            style="width:40rpx;height:40rpx;margin-bottom:4rpx;"></image>
        </view>
        <view v-if="showNum" class="position-absolute right-10 " style="top: -10rpx;"><u-badge type="error" max="99"
            shape="circle" :value="value"></u-badge></view>
        <view class="position-absolute authRed" v-if="info.auth == 1">红娘</view>
      </view>
      <!-- 聊天样式 -->
      <view v-if="isChat"
        :class="['flex', 'justify-between', showConfig ? 'align-center' : 'padding-right-32', 'padding-bottom-24']"
        :style="{ flex: 1, borderBottom: outLine ? '0' : '1px solid #eeeeee' }">
        <!-- align-center -->
        <view class="flex  flex-column justify-center">
          <view
            :class="['text-333',fontSizeConfig == 0 ? 'fu-fs28' : fontSizeConfig == 1 ? 'fu-fs28' :'fu-fs40','nameCut margin-bottom-10']">
            {{ name }}
          </view>
          <view v-if="!showTags"
            :class="['text-999',fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs24' :'fu-fs32','nameCut']">
            <text v-if="at_user_list && at_user_list.indexOf(String(myUid)) != -1"
              :style="{color: value > 0 ? 'red' : '#999'}"
              class="margin-right-8">[有人@我]</text>{{ desc == 'undefined' ? '' : desc }}
          </view>
        </view>

        <view v-if="!showTags" class="text-999 fu-fs24">
          <view v-if="!showConfig"
            :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs24' :'fu-fs32']"
            style="text-align: right;color: #bfbfbf;">{{ timeText }}</view>
          <view v-else>
            <slot name="config"></slot>
          </view>
          <view v-if="showMaxText">
            <slot name="showMaxText"></slot>
          </view>
          <view v-if="showJY" class="flex" style="justify-content: flex-end;">
            <image :src='STATIC_URL+"jys.png"' class="width-30 height-30 margin-top-10" mode=""></image>
          </view>
        </view>
      </view>
      <!-- 非聊天 -->
      <view v-else
        :class="['flex', 'align-center', 'justify-between', showBorder ? 'border-bottoms' : '', 'padding-bottom-24', 'padding-right-32']"
        style="flex: 1;">
        <view class="">
          <view :class="['text-999',fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs24' :'fu-fs40']">
            {{ title }}
          </view>
        </view>
        <view class="margin-right-10"><u-badge v-if="showNoChatNum" type="error" max="99" shape="circle"
            :value="value"></u-badge></view>
      </view>
    </view>
    <!-- 自定义内容 -->
    <view v-else class="flex justify-between padding-top-24  padding-left-32" @click="change"
      :style="{ borderBottom: outLine ? '1px solid #eeeeee' : '0', background: top ? '#E8E9E8' : '#fff' }">
      <slot name="DIY"></slot>
    </view>
  </u-swipe-action-item>
</template>

<script>
  export default {
    components: {
    },
    name: 'ben-chat-box',
    props: {
      at_user_list: {
        type: [String, Array],
        default: ''
      }, // @的人 uid
      UpaddingLeft: {
        type: String,
        default: '32rpx'
      },
      showJY: {
        type: Boolean,
        default: false
      },
      showAction: {
        type: Boolean,
        default: false
      },
      useProp: {
        type: Boolean,
        default: false
      },
      optionList: {
        type: Array,
        default: () => []
      },
      showMaxText: {
        type: Boolean,
        default: false
      },
      sessionId: {
        type: String,
        default: ''
      },
      name: {
        type: String,
        default: ''
      },
      desc: {
        type: String,
        default: ''
      },
      showTags: {
        type: Boolean,
        default: false
      }, // 添加标签时使用
      DIY: {
        type: Boolean,
        default: false
      }, // 内容自定义
      showConfig: {
        type: Boolean,
        default: false
      }, // 右侧插槽
      outLine: {
        type: Boolean,
        default: false
      }, // 控制下方border
      disabled: {
        type: Boolean,
        default: false
      },
      showBorder: {
        type: Boolean,
        default: true
      },
      isChat: {
        type: Boolean,
        default: true
      },
      path: {
        type: String,
        default: ''
      },
      value: {
        type: [String, Number],
        default: 10
      },
      showNum: {
        type: Boolean,
        default: true
      },
      title: {
        type: String,
        default: '新的朋友'
      },
      showNoChatNum: {
        type: Boolean,
        default: true
      },
      timeText: {
        type: [String, Number],
        default: ''
      }, // tag 展示时间时的值
      top: {
        type: Number,
        default: 0
      },
      showConfig: {
        type: Boolean,
        default: false
      },
      pathList: {
        type: Array,
        default: () => []
      },
      info: {
        type: Object,
        default: {}
      }
    },
    computed: {
      myUid() {
        return this.$store.state.WSURL && this.$store.state.WSURL.uid
      },
      fontSizeConfig() {
        return this.$store.state.fontSizeConfig
      },
      backList() {
        if (this.top) {
          return [{
              text: '取消',
              style: {
                padding: '50rpx',
                backgroundColor: '#EDA050'
              }
            },
            {
              text: '删除',
              style: {
                padding: '50rpx',
                backgroundColor: '#f56c6c'
              }
            }
          ];
        } else {
          return [{
              text: '置顶',
              style: {
                padding: '50rpx',
                backgroundColor: '#EDA050'
              }
            },
            {
              text: '删除',
              style: {
                padding: '50rpx',
                backgroundColor: '#f56c6c'
              }
            }
          ];
        }
      }
    },
    data() {
      return {
        options1: [{
            text: '置顶',
            style: {
              padding: '50rpx',
              backgroundColor: '#EDA050'
            }
          },
          {
            text: '删除',
            style: {
              padding: '50rpx',
              backgroundColor: '#f56c6c'
            }
          }
        ]
      };
    },
    methods: {
      change() {
        this.$emit('change');
      },
      changeAction(val) {
        console.log("这个是操作按钮", this.sessionId, val);
        if (val.index === 0) {
          if (this.backList[val.index].text === '置顶') {
            // 置顶
            this.$emit('changeIndex0', {
              sessionId: this.sessionId,
              type: 1
            });
          } else {
            // 取消置顶置顶
            this.$emit('changeIndex0', {
              sessionId: this.sessionId,
              type: 0
            });
          }
        }
        if (val.index === 1) {
          // 删除
          this.$emit('changeIndex1', this.sessionId);
        }
      }
    }
  };
</script>

<style lang="scss">
  .nameCut {
    max-width: 280rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .border-bottoms {
    border-bottom: 1px solid #dee0df;
  }

  .authRed {
    bottom: 10rpx;
    left: 50%;
    transform: translate(-50%, 0);
    background: #EA4459;
    font-size: 20rpx;
    color: #fff;
    border-radius: 6rpx;
    white-space: nowrap;
    padding: 0 4rpx;
  }
</style>
