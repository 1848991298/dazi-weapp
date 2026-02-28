<template>
  <!-- :style="{justifyContent: !me ? '' : 'space-between'}" -->
  <view class="margin-bottom-32">

    <!-- 他人消息 -->
    <view v-if="!me" class="flex">
      <view v-if="showChecked && info.payload.text != '已撤回' && info.payload.text != '对方撤回了一条消息'" class="">
        <image @click.stop="changeCheck" v-if="info.isCheck" :src="BASE_STATIC_URL + 'global/checked.png'"
          class="width-40 height-40 margin-right-16" mode=""></image>
        <image @click.stop="changeCheck" v-if="!info.isCheck" :src="BASE_STATIC_URL + 'global/unchecked.png'"
          class="width-40 height-40 margin-right-16" mode="">
        </image>
      </view>
      <view class="flex">
        <image @click="changeOtherInfo" :src="userImg" class="width-80 height-80 radius-80 margin-right-24"
          mode="aspectFill"
          @tap.stop="info.from_user.lid && wantNaTo(`/pages/www/datingMaterials/datingMaterials?uid=${info.from_user.user_id}&lid=${info.from_user.lid}`)">
        </image>
        <view class="position-relative">
          <view v-if="types == 1 || types == 3 || types == 4 || types == 2 || types == 10 || types == 7"
            class="text-999 margin-bottom-6"
            :class="['text-999','margin-bottom-6',fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">
            {{parseTimeVal(info.time)}}
          </view>
          <!-- <view class="fu-fs20 text-666 margin-bottom-8">{{ username }}</view> -->
          <!-- 文本 -->
          <block v-if="types == 1">
            <view class="bg-white radius-16 padding-right-16 padding-left-16" v-if="info.payload.is_card == 1"
              @tap="wantToSee(info.payload.card_info.user_id,info.payload.card_info.lid)">
              <view class="flex align-center padding-top-16 padding-bottom-16"
                style="max-width: 380rpx;width: fit-content;olor: #000;min-width: 380rpx;height: 120rpx;">
                <image class="width-88 height-88 margin-right-20" :src="info.payload.card_info.head_img"
                  mode="aspectFill"></image>
                <text>{{info.payload.card_info.name}}</text>
              </view>
              <view class="text-999 border-top padding-top-5 padding-bottom-5 fu-fs20">个人名片</view>
            </view>
            <view v-else @longpress.stop="longpressTap"
              class="padding-top-16 padding-bottom-16 padding-right-16 padding-left-16 radius-16 bg-white"
              style="max-width: 519rpx;width: fit-content;min-width: 90rpx;min-height: 70rpx;">
              <p v-if="types === 1"
                :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']"
                style="display: flex;align-items: center;flex-wrap: wrap;" v-html="renderTxt(content)" />
            </view>
          </block>
          <!-- 语音消息 -->
          <view v-if="types == 3"
            class="padding-top-16 padding-bottom-16 padding-right-16 padding-left-16 radius-16 bg-white"
            style="max-width: 519rpx;width: fit-content" @click="changBos">
            <view class="flex align-center" :style="{width: `${Number(info.payload.duration)*30}rpx`}">
              <!-- <image v-if="hideCss" src="../../static/bofangicon.png"
								class="width-30 height-30 margin-right-20" mode="aspectFill"></image> -->
              <view v-if="!info.isAuto" class="flex align-center ">
                <view class="small-1">

                </view>
                <view class="middle-1">

                </view>
                <view class="large-1">

                </view>
              </view>
              <view v-else class="flex align-center ">
                <view class="small">

                </view>
                <view class="middle">

                </view>
                <view class="large">

                </view>
              </view>
              <view class="margin-left-10">{{ info.payload.duration }}</view>
            </view>
          </view>
          <!-- 视频消息 -->
          <view class="flex align-center " v-if="types == 4">
            <image v-if="info.is_refuse == 1" :src="BASE_STATIC_URL + 'gan.png'"
              class="width-32 margin-right-20 height-32">
            </image>
            <view v-if="types == 4" @longpress.stop="longpressTap" @click="toVideo(info.payload.url)"
              class="padding-top-16 padding-bottom-16 padding-right-16 padding-left-16 radius-16 bg-white position-relative"
              style="max-width: 519rpx;width: fit-content;background-color: #fff;color: #000;">
              <image class="width-487 height-300" :src="info.payload.thumb" mode="aspectFill"></image>
              <view class="width-519 height-332 position-absolute flex align-center justify-center"
                style="top: 0;left: 0;">
                <image src="/static/vbofangicon.png" class="width-80 height-80 ">
                </image>
              </view>
            </view>
          </view>
          <!-- 图片 -->
          <block v-if="types === 2">
            <image @longpress.stop="longpressTap" class="width-240 height-240" v-if="info.payload.size == 0"
              :src="content" mode="aspectFill" @click="viewImg"></image>
            <view class="position-relative" v-else>
              <image @longpress.stop="longpressTap" class="width-240 height-240" :src="content" mode="aspectFill"
                @click="viewImg"></image>
              <!-- <text class="position-absolute giftNum">
                <text class="fu-fs30" style="color: #fff; text-shadow: 0 0 5px #FF9898, 0 0 10px #FF9898;">X</text>
                <text class="fu-fs40"
                  style="color: #fff; text-shadow: 0 0 5px #FF9898, 0 0 10px #FF9898;">{{info.payload.size}}</text>
              </text> -->
            </view>
          </block>
          <!-- 转账 -->
          <view @click="toTurn" v-if="types === 10"
            class="width-400 flex flex-column justify-between padding-top-10 padding-bottom-10 padding-left-12 padding-right-12"
            :style="{ 'background-color': '#E4903F', 'border-radius': '12rpx', opacity: info.payload.status == 1 || info.payload.status == 3 ? 0.6 : 1 }">
            <view class="flex align-center padding-bottom-10 margin-bottom-8" style="border-bottom: 1px solid #f2f2f2;">
              <u-icon name="rmb-circle" color="#fff" size="40"></u-icon>
              <view class="margin-left-20">
                <view class="fu-fs24 text-white">¥{{ info.payload.money }}</view>
                <view class="fu-fs24 text-white">
                  {{ info.payload.description ? info.payload.description : '请收款' }}
                </view>
              </view>
            </view>
            <view class="fu-fs24 text-white">转账</view>
          </view>
          <!-- 红包信息 -->
          <view v-if="types === 7"
            class="width-400 flex flex-column justify-between padding-top-10 padding-bottom-10 padding-left-12 padding-right-12"
            :style="{
							'background-color': '#E4903F',
							'border-radius': '12rpx',
							opacity: info.payload.user_status ? 0.6 : info.payload.status == 1 || info.payload.status == 3 ? 0.6 : 1
						}" @click.passive="getBao">
            <view class="flex align-center padding-bottom-10 margin-bottom-8" style="border-bottom: 1px solid #f2f2f2;">
              <image :src="BASE_STATIC_URL + 'redBao.png'" class="width-80 height-80 flex-shrink" mode="aspectFill">
              </image>
              <view class="margin-left-20">
                <view class="fu-fs30 text-white width-260"
                  style="text-overflow: ellipsis;white-space: nowrap;overflow: hidden;">
                  {{ info.payload.description ? info.payload.description : '恭喜发财，大吉大利' }}
                </view>
                <view class="fu-fs24 text-white">
                  {{ info.payload.status == 1 ? '红包已领完' : info.payload.user_status ? '已领取' : info.payload.status == 3 ? '红包已过期' : '' }}
                </view>
              </view>
            </view>
            <view class="fu-fs24 text-white">红包</view>
          </view>

          <!-- 长按操作 -->
          <view class="po_ height-157 width-260 bgs_ flex align-center justify-around" v-if="showConfig">
            <view v-if="types == 1" class="flex flex-column align-center" @click="copy_">
              <image :src="BASE_STATIC_URL + 'copys.png'" class="width-40 height-40" mode="aspectFill"></image>
              <view class="text-white fu-fs28"
                :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
                复制</view>
            </view>
            <!-- v-if="types != 3" -->
            <!-- <view class="flex flex-column align-center" @click="likeMessage">
							<image src="@/static/stass.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28"
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								收藏</view>
						</view> -->
            <!-- <view class="flex flex-column align-center" @click="zhuanMessage">
							<image src="@/static/kks4.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28"
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								转发</view>
						</view> -->
            <!-- <view v-if="userInfo.is_edit && types == 1" class="flex flex-column align-center"
							@click="updateMessage">
							<image src="@/static/kks2.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28"
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								编辑</view>
						</view> -->
            <view v-if="!groupId" class="flex flex-column align-center" @click="delMessage">
              <image :src="BASE_STATIC_URL + 'kks3.png'" class="width-40 height-40" mode="aspectFill"></image>
              <view class="text-white fu-fs28"
                :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
                删除</view>
            </view>
            <!-- v-if="!groupId" -->
            <!-- <view class="flex flex-column align-center" @click="chooseALlMessage">
							<image src="@/static/kks1.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28"
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								多选</view>
						</view> -->
            <!-- <view class="flex flex-column align-center" @click="zhuanMessage">
							<image src="@/static/stass.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28">编辑</view>
						</view> -->
            <!-- <view
							v-if="(new Date().getTime() - Number(info.time + '000')) / 1000 < Number(timeOut) && Number(userRole) >= 2"
							:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']"
							class="flex flex-column align-center" @click="remove_">
							<image src="@/static/backs_.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28">撤回</view>
						</view> -->
          </view>
        </view>
      </view>
    </view>

    <!-- 我发送的 -->
    <view v-else class="flex justify-between">
      <view v-if="showChecked && info.payload.text != '已撤回' && info.payload.text != '对方撤回了一条消息'" class="">
        <image @click="changeCheck" v-if="info.isCheck" :src="BASE_STATIC_URL + 'global/checked.png'"
          class="width-40 height-40 margin-right-16" mode=""></image>
        <image @click="changeCheck" v-if="!info.isCheck" :src="BASE_STATIC_URL + 'global/unchecked.png'"
          class="width-40 height-40 margin-right-16" mode="">
        </image>
      </view>
      <view v-else></view>
      <view class="flex">
        <view class="position-relative" style="display: flex;flex-direction: column;align-items: flex-end;">
          <view v-if="types == 1 || types == 3 || types == 4 || types == 2 || types == 10 || types == 7"
            :class="['text-999','margin-bottom-6',fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']">
            {{parseTimeVal(info.time)}}
          </view>
          <!-- 文本 -->
          <block v-if="types == 1">
            <view class="bg-white radius-16 padding-right-16 padding-left-16" v-if="info.payload.is_card == 1"
              @tap="wantToSee(info.payload.card_info.user_id,info.payload.card_info.lid)">
              <view class="flex align-center padding-top-16 padding-bottom-16"
                style="max-width: 380rpx;width: fit-content;olor: #000;min-width: 380rpx;height: 120rpx;">
                <image class="width-88 height-88 margin-right-20" :src="info.payload.card_info.head_img"
                  mode="aspectFill"></image>
                <text>{{info.payload.card_info.name}}</text>
              </view>
              <view class="text-999 border-top padding-top-5 padding-bottom-5 fu-fs20">个人名片</view>
            </view>
            <view class="flex align-center" v-else>
              <image v-if="info.is_refuse == 1" :src="BASE_STATIC_URL + 'gan.png'"
                class="width-32 margin-right-20 height-32">
              </image>
              <view v-if="types == 1" @longpress.stop="longpressTap"
                class="padding-top-16 padding-bottom-16 padding-right-16 padding-left-16 radius-16 bg-white"
                style="max-width: 519rpx;width: fit-content;background-color: #FF9898;color: #fff;min-width: 90rpx;min-height: 70rpx;">
                <p v-if="types === 1"
                  :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs40']"
                  style="display: flex;align-items: center;flex-wrap: wrap;" v-html="renderTxt(content)" />
              </view>
            </view>
          </block>
          <!-- 语音消息 -->
          <view class="flex align-center" v-if="types == 3">
            <image v-if="info.is_refuse == 1" :src="BASE_STATIC_URL + 'gan.png'"
              class="width-32 margin-right-20 height-32">
            </image>
            <view v-if="types == 3" @longpress.stop="longpressTap"
              class="padding-top-16 padding-bottom-16 padding-right-16 padding-left-16 radius-16 bg-white"
              style="max-width: 519rpx;width: fit-content;background-color: #9BE967;color: #000;" @click="changBos">
              <view class="flex align-center" :style="{width: `${Number(info.payload.duration)*30}rpx`}">
                <view>{{ info.payload.duration }}</view>
                <!-- <image src="../../static/bofangicon.png" class="width-30 height-30 margin-left-20 rotI"
									mode="aspectFill"></image> -->
                <view v-if="!info.isAuto" class="flex align-center ">
                  <view class="small-1">
                  </view>
                  <view class="middle-1">
                  </view>
                  <view class="large-1">
                  </view>

                </view>
                <view v-else class="flex align-center ">
                  <view class="small">
                  </view>
                  <view class="middle">
                  </view>
                  <view class="large">
                  </view>
                </view>
              </view>
            </view>
          </view>
          <!-- 视频消息 -->
          <view class="flex align-center" v-if="types == 4">
            <image v-if="info.is_refuse == 1" :src="BASE_STATIC_URL + 'gan.png'"
              class="width-32 margin-right-20 height-32">
            </image>
            <view v-if="types == 4" @longpress.stop="longpressTap" @click="toVideo(info.payload.url)"
              class="padding-top-16 padding-bottom-16 padding-right-16 padding-left-16 radius-16 bg-white position-relative"
              style="max-width: 519rpx;width: fit-content;background-color: #9BE967;color: #000;">
              <image class="width-487 height-300" :src="info.payload.thumb" mode="aspectFill"></image>
              <view class="width-519 height-332 position-absolute flex align-center justify-center"
                style="top: 0;left: 0;">
                <image src="/static/vbofangicon.png" class="width-80 height-80 ">
                </image>
              </view>
            </view>
          </view>
          <!-- 图片 -->
          <block v-if="types === 2">
            <view class="flex align-center" v-if="info.payload.size == 0">
              <image v-if="info.is_refuse == 1" :src="BASE_STATIC_URL + 'gan.png'"
                class="width-32 margin-right-20 height-32">
              </image>
              <image @longpress.stop="longpressTap" class="width-240 height-240" v-if="types === 2" :src="content"
                mode="aspectFill" @click="viewImg"></image>
            </view>
            <view class="position-relative" v-else>
              <image @longpress.stop="longpressTap" class="width-240 height-240" :src="content" mode="aspectFill"
                @click="viewImg"></image>
              <!-- <text class="position-absolute giftNum">
                <text class="fu-fs30" style="color: #fff; text-shadow: 0 0 5px #FF9898, 0 0 10px #FF9898;">X</text>
                <text class="fu-fs40"
                  style="color: #fff; text-shadow: 0 0 5px #FF9898, 0 0 10px #FF9898;">{{info.payload.size}}</text>
              </text> -->
            </view>
          </block>
          <!-- 转账 -->
          <view @click="toTurnMe" class="flex align-center" v-if="types == 10">
            <image v-if="info.is_refuse == 1" :src="BASE_STATIC_URL + 'gan.png'"
              class="width-32 margin-right-20 height-32">
            </image>
            <view v-if="types === 10"
              class="width-400 flex flex-column justify-between padding-top-10 padding-bottom-10 padding-left-12 padding-right-12"
              :style="{ 'background-color': '#E4903F', 'border-radius': '12rpx', opacity: info.payload.status == 1 || info.payload.status == 3 ? 0.6 : 1 }">
              <view class="flex align-center padding-bottom-10 margin-bottom-8"
                style="border-bottom: 1px solid #f2f2f2;">
                <u-icon name="rmb-circle" color="#fff" size="40"></u-icon>
                <view class="margin-left-20">
                  <view class="fu-fs24 text-white">¥{{ info.payload.money }}</view>
                  <view class="fu-fs24 text-white">
                    {{ info.payload.description ? info.payload.description : '请收款' }}
                  </view>
                </view>
              </view>
              <view class="fu-fs24 text-white">转账</view>
            </view>
          </view>
          <!-- 红包信息 -->
          <view v-if="types === 7"
            class="width-400 flex flex-column justify-between padding-top-10 padding-bottom-10 padding-left-12 padding-right-12"
            :style="{ 'background-color': '#E4903F', 'border-radius': '12rpx', opacity: info.payload.user_status ? 0.6 : 1 }"
            @click.passive="getBao">
            <view class="flex align-center padding-bottom-10 margin-bottom-8" style="border-bottom: 1px solid #f2f2f2;">
              <image :src="BASE_STATIC_URL + 'redBao.png'" class="width-80 height-80 flex-shrink" mode="aspectFill">
              </image>
              <view class="margin-left-20">
                <view class="fu-fs30 text-white width-260"
                  style="text-overflow: ellipsis;white-space: nowrap;overflow: hidden;">
                  {{ info.payload.description ? info.payload.description : '恭喜发财，大吉大利' }}
                </view>
                <view class="fu-fs24 text-white">
                  {{ info.payload.status == 1 ? '红包已领完' : info.payload.user_status ? '已领取' : info.payload.status == 3 ? '红包已过期' : '' }}
                </view>
              </view>
            </view>
            <view class="fu-fs24 text-white">红包</view>
          </view>
          <!-- 群操作一次性展示消息  -->
          <view
            v-if="types === -200 || types === -201 || types === -202 || types === -204 || types === -205 || types === -207 || types === -208"
            class=" fu-fs24 text-999 flex flex-column justify-between padding-top-10 padding-bottom-10 padding-left-12 padding-right-12"
            style="width:700rpx;text-align: center;">
            {{ info.payload.text }}
          </view>

          <!-- 长按操作 -->
          <view class=" height-157 width-260  bgs1_ flex align-center justify-around pos_" v-if="showConfig">
            <view v-if="types == 1" class="flex flex-column align-center" @click="copy_">
              <image :src="BASE_STATIC_URL + 'copys.png'" class="width-40 height-40" mode="aspectFill"></image>
              <view
                :class="['text-white',fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
                复制</view>
            </view>
            <!-- <view class=" flex flex-column align-center" @click="likeMessage">
							<image src="../../static/stass.png" class="width-40 height-40" mode="aspectFill">
							</image>
							<view class="text-white fu-fs28"
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								收藏</view>
						</view>
						<view class="flex flex-column align-center" @click="zhuanMessage">
							<image src="@/static/kks4.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28"
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								转发</view>
						</view> -->
            <!-- <view v-if="userInfo.is_edit && types == 1" class="flex flex-column align-center"
							@click="updateMessage">
							<image src="@/static/kks2.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28"
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								编辑</view>
						</view> -->
            <view v-if="!groupId" class="flex flex-column align-center" @click="delMessage">
              <image :src="BASE_STATIC_URL + 'kks3.png'" class="width-40 height-40" mode="aspectFill"></image>
              <view class="text-white fu-fs28"
                :class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
                删除</view>
            </view>
            <!-- v-if="!groupId" -->
            <!-- <view class="flex flex-column align-center" @click="chooseALlMessage">
							<image src="@/static/kks1.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28"
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								多选</view>
						</view> -->
            <!-- <view v-if="(new Date().getTime() - Number(info.time + '000')) / 1000 < Number(timeOut)"
							class="flex flex-column align-center" @click="remove_">
							<image src="@/static/backs_.png" class="width-40 height-40" mode="aspectFill"></image>
							<view class="text-white fu-fs28"a
								:class="[fontSizeConfig == 0 ? 'fu-fs24' : fontSizeConfig == 1 ? 'fu-fs28' : 'fu-fs32']">
								撤回</view>
						</view> -->
          </view>
        </view>
        <block v-if="types !== -200">
          <image :src="userInfo.avatar" class="width-80 height-80 radius-80 margin-left-24" mode="aspectFill">
          </image>
        </block>
      </view>
    </view>

  </view>
</template>

<script>
  import {
    emojiMap,
    emojiUrl
  } from '../emoji/emojiMap.js';
  import {
    parseTime
  } from '@/common/utils/utils.js'
  export default {
    name: 'ben-chat-list',
    props: {
      hideCss: {
        type: Boolean,
        default: true
      },
      groupId: {
        type: [Number, String],
        default: ''
      },
      timeOut: {
        type: [Number, String],
        default: 2
      },
      info: {
        type: Object,
        default: () => {}
      },
      // 消息类型
      types: {
        type: Number,
        default: 1
      },
      // 是否自己的消息
      me: {
        type: Number,
        default: 1
      },
      // 聊天内容
      content: {
        type: String,
        default: ''
      },
      // 用户名
      username: {
        type: String,
        default: ''
      },
      // 用户头像
      userImg: {
        type: String,
        default: ''
      },
      userRole: {
        type: [Number, String],
        default: 1
      },
      useIndex: {
        type: Number,
        default: 0
      }, // 当前索引
      showChecked: {
        type: Boolean,
        default: false
      }
    },
    data() {
      return {
        uIndex: 0,
        showConfig: false,
        emojiList: emojiMap,
        emojiUrl,
        realHideCss: true
      };
    },
    computed: {
      userInfo() {
        return this.$store.getters.userInfo;
      },
      fontSizeConfig() {
        return this.$store.state.fontSizeConfig
      },
      userInfo() {
        return this.$store.state.userInfo
      }
    },
    methods: {
      changeCheck() {
        this.$emit('changeCheckItem', this.info)
      },
      parseTimeVal(time) {
        return parseTime(time)
      },
      toVideo(url) {
        uni.setStorageSync('localVideo', url)
        uni.navigateTo({
          url: '/pages/addressBook/components/videoPlay/index'
        })
      },

      toTurnMe() {
        this.$emit('changeTurnToMe', this.info);
      },
      toTurn() {
        this.$emit('changeTurnTo', this.info);
      },
      changBos() {
        this.$emit('changBos', this.info);
      },
      // 点击想查看对方
      changeOtherInfo() {
        if (this.showChecked) return
        this.$emit('changeOtherInfo', this.info);
      },
      // 点击红包
      getBao() {
        this.$emit('getBao', this.info);
      },
      // 收藏消息
      likeMessage() {
        this.$emit('likeMessage', this.info);
      },
      zhuanMessage() {
        this.$emit('zhuanMessage', this.info);
      },
      updateMessage() {
        this.$emit('updateMessage', this.info);
      },
      delMessage() {
        this.$emit('delMessage', this.info);
      },
      chooseALlMessage() {
        this.$emit('chooseALlMessage', this.info);
      },
      // 长按信息
      longpressTap() {
        if (this.showChecked) return
        if (this.info.payload.text === '已撤回' || this.info.payload.text === '对方撤回了一条消息') return;
        this.$emit('changeUseIndex', this.useIndex);
      },
      opened() {
        this.showConfig = true;
      },
      showRemovw() {
        let str = this.info.time + '000';
        console.log(str);
        return true;
      },
      // 预览图片
      viewImg() {
        uni.previewImage({
          urls: [this.content]
        });
      },
      /**
       * @description: 输出图片
       * @return {*}
       */
      customEmoji(value) {
        return `<img src="${emojiUrl}${value}" style="width:20px;height: 20px;" />`;
      },
      renderTxt(txt = '') {
        // console.log("看看是不是会报错",txt,JSON.parse(txt))
        let {
          emojiList
        } = this;
        let rnTxt = [];
        let match = null;
        const regex = /(\[.*?\])/g;
        let start = 0;
        let index = 0;
        while ((match = regex.exec(txt))) {
          index = match.index;
          if (index > start) {
            rnTxt.push(txt.substring(start, index));
          }
          if (match[1] in emojiList) {
            const v = emojiList[match[1]];
            rnTxt.push(this.customEmoji(v));
          } else {
            rnTxt.push(match[1]);
          }
          start = index + match[1].length;
        }
        rnTxt.push(txt.substring(start, txt.length));
        let txtUrl = rnTxt.toString().replace(/,/g, '')
        let txts = this.returnUrl(txtUrl)
        return txts;
      },
      // 识别网址
      returnUrl(txtUrl) {
        let uw = txtUrl.replace(/^(f|ht){1}(tp|tps):\/\/([\w-]+\.)+[\w-]+(\/[\w- ./?%&=]*)?/g, function(website) {
          return "<a href='" + website + "' target='_blank'>" + website + "</a>";
        });
        return uw;
      },
      closed() {
        this.showConfig = false;
      },
      copy_() {
        let that = this;
        uni.setClipboardData({
          data: that.content,
          showToast: true,
          success: function() {
            that.showConfig = false;
          }
        });
      },
      remove_() {
        this.$emit('removeMessage', this.info);
      },
      wantToSee(id, lid) {
        this.$emit('wantToSee', id, lid);
      },
      wantNaTo(url) {
        uni.navigateTo({
          url: url
        })
      }
    }
  };
</script>

<style>
  .small-1 {
    width: 20rpx;

    height: 20rpx;

    border-style: solid;

    border-top-color: transparent;

    border-left-color: transparent;

    border-bottom-color: transparent;

    border-radius: 50%;

    box-sizing: border-box;

    vertical-align: middle;

    display: inline-block;

    color: #A2A2A2;
  }

  .middle-1 {

    width: 40rpx;

    height: 40rpx;

    border-style: solid;

    border-top-color: transparent;

    border-left-color: transparent;

    border-bottom-color: transparent;

    border-radius: 50%;

    box-sizing: border-box;

    vertical-align: middle;

    display: inline-block;

    margin-left: -14px;

    /* animation: show2 3s ease-in-out infinite; */

    opacity: 1;

    color: #A2A2A2;

  }

  .large-1 {

    width: 30px;

    height: 30px;

    border-style: solid;

    border-top-color: transparent;

    border-left-color: transparent;

    border-bottom-color: transparent;

    border-radius: 50%;

    box-sizing: border-box;

    vertical-align: middle;

    display: inline-block;

    margin-left: -24px;

    /* animation: show3 3s ease-in-out infinite; */

    opacity: 1;

    color: #A2A2A2;

  }

  .small {

    width: 20rpx;

    height: 20rpx;

    border-style: solid;

    border-top-color: transparent;

    border-left-color: transparent;

    border-bottom-color: transparent;

    border-radius: 50%;

    box-sizing: border-box;

    vertical-align: middle;

    display: inline-block;

    color: #A2A2A2;

  }

  .middle {

    width: 40rpx;

    height: 40rpx;

    border-style: solid;

    border-top-color: transparent;

    border-left-color: transparent;

    border-bottom-color: transparent;

    border-radius: 50%;

    box-sizing: border-box;

    vertical-align: middle;

    display: inline-block;

    margin-left: -14px;

    animation: show2 3s ease-in-out infinite;

    opacity: 1;

    color: #A2A2A2;

  }

  @keyframes show2 {

    0% {
      opacity: 0;
    }

    30% {
      opacity: 1;
    }

    100% {
      opacity: 0;
    }

  }

  .cricleplay {

    width: 100%;

  }

  .large {

    width: 30px;

    height: 30px;

    border-style: solid;

    border-top-color: transparent;

    border-left-color: transparent;

    border-bottom-color: transparent;

    border-radius: 50%;

    box-sizing: border-box;

    vertical-align: middle;

    display: inline-block;

    margin-left: -24px;

    animation: show3 3s ease-in-out infinite;

    opacity: 1;

    color: #A2A2A2;

  }

  @keyframes show3 {

    0% {
      opacity: 0;
    }

    60% {
      opacity: 1;
    }

    100% {
      opacity: 0;
    }

  }

  .line1s {
    border-radius: 50%;
    background-color: #aaa;
    width: 10rpx;
    height: 10rpx;
  }

  .line2s {
    border-radius: 50%;
    border-right: 2px solid #aaa;
    background-color: #fff;
    width: 30rpx;
    height: 30rpx;
  }

  .line3s {
    border-radius: 50%;
    border-right: 2px solid #aaa;
    background-color: #fff;
    width: 38rpx;
    height: 38rpx;
  }

  .rotI {
    transform: rotateY(180deg);
    justify-content: space-between;
  }

  .bgs_ {
    /* background: url($backUrl+'longtap.png') no-repeat center;
		background-size: 100% 100%; */
    background-color: #333;
    border-radius: 16rpx;
  }

  .bgs1_ {
    /* background: url($backUrl+'longtap1.png') no-repeat center;
		background-size: 100% 100%; */
    background-color: #333;
    border-radius: 16rpx;
  }

  .po_ {
    position: absolute;
    position: absolute;
    bottom: -170rpx;
    let: 0rpx;
    z-index: 9999;
  }

  .po_::after {
    content: "";
    display: block;
    position: absolute;
    top: -9rpx;
    left: 30rpx;
    border-bottom: 10rpx solid #333;
    border-right: 10rpx solid transparent;
    border-left: 10rpx solid transparent;
  }

  .pos_ {
    position: absolute;
    bottom: -170rpx;
    right: 0rpx;
    z-index: 9999;
  }

  .pos_::after {
    content: "";
    display: block;
    position: absolute;
    top: -9rpx;
    right: 30rpx;
    border-bottom: 10rpx solid #333;
    border-right: 10rpx solid transparent;
    border-left: 10rpx solid transparent;
  }

  .videoIcon {
    /* top: calc(50% - 259.5rpx); */
    /* left: calc(50% - 166rpx); */
  }

  .giftNum {
    right: 0;
    bottom: 0;
    color: black;
    text-shadow: 2px 2px white;
    font-style: italic;
  }
</style>
