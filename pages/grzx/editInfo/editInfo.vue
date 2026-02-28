<template>
  <page-body>
    <view class="page">
      <view class="flex benben-position-layout flex flex-wrap align-center editInfo_flex_0_ijjj"
        :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
        <view class='flex flex-wrap align-center justify-between flex-sub editInfo_fd0_0_ijjj'>
          <view class='flex flex-wrap align-center editInfo_fd0_0_c0_ijjj' @tap.stop="handleJumpDiy" data-type="back"
            data-url="1">
            <text class='fu-iconfont2  editInfo_fd0_0_c0_c0_ijjj'>&#xE794;</text>
          </view>
          <view class='flex flex-wrap align-stretch justify-center'>
            <text class='editInfo_fd0_0_c1_c0_ijjj'>{{$t('编辑资料')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-end editInfo_fd0_0_c0_ijjj'>
          </view>
        </view>

      </view>
      <view :style="{height: (88+StatusBarRpx)+'rpx'}"></view>
      <!---flex布局flex布局开始-->
      <view class="flex flex-direction flex-wrap align-stretch benben-flex-layout">
        <view class='flex flex-wrap align-center justify-between editInfo_fd1_0_ijjj'>
          <view class='flex flex-direction flex-wrap align-start'>
            <text class='editInfo_fd1_0_c0_c0_ijjj'>{{$t('头像')}}</text>
            <text class='editInfo_fd1_0_c0_c1_ijjj'>{{$t('建议使用真实的照片作为头像')}}</text>
          </view>
          <view class='flex flex-wrap align-center'>
            <view class='flex flex-wrap align-center editInfo_fd1_0_c1_c0_ijjj'>
              <image class='editInfo_fd1_0_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"252.png"'
                v-if=" dataInfo && dataInfo.audit_status=='1'"></image>
              <benben-image-upload :path.sync="avatar" :img-id.sync="avatar" :is-cropping="true" :is-show-clean="true"
                atype="upload" img-from="all" cropping-types="settled" cropping-width="200" cropping-height="200"
                class="upload position-relative">
                <benben-clean-icon v-if="avatar"
                  class='fu-iconfont2 position-absolute editInfo_fd1_0_c1_c0_c1_icon_ijjj'
                  hand-name="benben-image-upload" hand-method="delImage">&#xE8E7;</benben-clean-icon>
                <image class=" editInfo_fd1_0_c1_c0_c1_image_ijjj" mode="aspectFill"
                  :src="avatar ? avatar : STATIC_URL+'171.jpg'"></image>
              </benben-image-upload>
            </view>
            <image class='editInfo_fd1_0_c1_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"218.png"'></image>
          </view>
        </view>
        <view class='flex flex-direction flex-wrap align-start justify-between editInfo_fd1_0_ijjj'>
          <view class='flex flex-direction flex-wrap align-start editInfo_fd1_1_c0_ijjj'>
            <text class='editInfo_fd1_0_c0_c0_ijjj'>{{$t('照片墙')}}</text>
            <text class='editInfo_fd1_0_c0_c1_ijjj'>{{$t('建议上传多张不同的清晰的真实照片，全方位展示自己')}}</text>
          </view>
          <benben-images-upload ref="benbenImagesUploadfd1_1_c1" :img-list.sync="album" :img-ids.sync="imgIds"
            :maxlength="9">
            <view class="flex flex-wrap align-start flex">

              <view v-for="(image, index) in album" :key="index" class='flex position-relative editInfo_fd1_1_c10_ijjj'>
                <benben-clean-icon class='fu-iconfont2 position-absolute editInfo_fd1_0_c1_c0_c1_icon_ijjj'
                  hand-name="benben-images-upload" hand-method="delImage"
                  :hand-index="index">&#xE8E7;</benben-clean-icon><benben-image-item class='editInfo_fd1_1_c101_ijjj'
                  mode="aspectFill" hand-name="benben-images-upload" hand-method="previewImage" :hand-index="index"
                  :src='image'></benben-image-item>
                <image class='editInfo_fd1_0_c1_c0_c0_ijjj' mode="aspectFit" :src='STATIC_URL+"252.png"'
                  v-if=" dataInfo.xiangceshenhezhuangtai=='1'"></image>
              </view>


              <benben-image-item v-if="album && album.length<9" class='editInfo_fd1_1_c11_ijjj' mode="aspectFit"
                hand-name="benben-images-upload" hand-method="manyChooseImage"
                :src='STATIC_URL+"253.png"'></benben-image-item>

            </view>
          </benben-images-upload>
        </view>
        <view class='flex flex-direction flex-wrap align-start justify-between editInfo_fd1_0_ijjj'>
          <view class='flex flex-direction flex-wrap align-start editInfo_fd1_1_c0_ijjj'>
            <text class='editInfo_fd1_0_c0_c0_ijjj'>{{$t('魅力视频')}}</text>
            <text class='editInfo_fd1_0_c0_c1_ijjj'>{{$t('建议上传展示个人魅力的真实视频，全方位展示自己')}}</text>
          </view>

          <!-- <benben-video-upload ref="upload1766037351501" img-from="all" :src.sync="video" :video-id.sync="video">
            <template v-slot="{src, poster}">
              <view class='flex position-relative'>
                <image class='editInfo_fd1_1_c101_ijjj' mode="aspectFit" :src='poster?poster:STATIC_URL+"399.png"'>
                </image>

              </view>
            </template></benben-video-upload> -->
          <benben-files-upload class="flex align-center flex fd1_0_ijhd" ref="benbenFilesUploadfd1_0"
            :file-list.sync="videoList" :file-ids.sync="video_id" :is-show-clean='true' :maxlength="9">
            <template v-slot="{ fileList }">
              <view class="flex align-center flex-wrap flex_list_fd1_0_ijhd">
                <view v-for="(flie, index) in fileList" :key="index"
                  class="flex flex_file_fd1_0_ijhd position-relative">

                  <image class='editInfo_fd1_1_c101_ijjj' mode="aspectFill" :src='flie.thumb'></image>
                  <!-- <text class=" flex_text_fd1_0_ijhd"
                    @tap.stop="$refs.benbenFilesUploadfd1_0.previewFile(index)">{{ flie.name }}</text> -->
                  <image class='play_video' mode="aspectFit" :src='STATIC_URL+"352.png"' @tap.stop="goLookVideo(flie)">
                  </image>
                  <text class="fu-iconfont2  flex_icon_fd1_0_ijhd"
                    @tap.stop="$refs.benbenFilesUploadfd1_0.delFile(index)">&#xE8E7;</text>

                </view>
              </view>
              <image class='editInfo_fd1_1_c101_ijjj' mode="aspectFit" :src='STATIC_URL+"399.png"' style="margin: 0 30rpx 32rpx 0;"
                @tap.stop="$refs.benbenFilesUploadfd1_0.manyChooseFiles()" v-if="videoList.length<9"></image>
              <!-- <button v-if="videoList.length<1" class='fd1_01_ijhd'
                @tap.stop="$refs.benbenFilesUploadfd1_0.manyChooseFiles()">{{$t('上传文件')}}</button> -->
            </template>
          </benben-files-upload>

        </view>
        <view class='flex flex-direction flex-wrap align-stretch editInfo_fd1_3_ijjj'>
          <view class='flex flex-wrap align-center editInfo_fd1_3_c0_ijjj'>
            <text>{{$t('基本资料')}}</text>
          </view>
          <view class='flex flex-wrap align-center justify-between editInfo_fd1_3_c1_ijjj'>
            <view class='flex flex-wrap align-center'>
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj'>{{$t('昵称')}}</text>
            </view>
            <view class='flex flex-wrap align-center'>
              <benben-input class='editInfo_fd1_3_c1_c1_c0_ijjj' type="text" :placeholder="$t('请输入')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='false'
                placeholder-style="color:rgba(33, 33, 33, 1);font-size:28rpx" v-model="dataInfo.nickname" />
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between editInfo_fd1_3_c1_ijjj'>
            <view class='flex flex-wrap align-center'>
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj'>{{$t('所在城市')}}</text>
            </view>
            <view class='flex flex-wrap align-center' @tap.stop="handleJumpDiy" data-type="navigateTo"
            :data-url="`/pages/homePage/address/address-search`">
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj' v-if=" address==''">{{$t('请选择')}}</text><text
                class='editInfo_fd1_3_c1_c0_c0_ijjj' v-if=" address!=''">{{address}}</text>
              <image class='editInfo_fd1_3_c2_c1_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"175.png"'></image>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between editInfo_fd1_3_c1_ijjj'>
            <view class='flex flex-wrap align-center'>
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj'>{{$t('性别')}}</text>
            </view>
            <view class='flex flex-wrap align-center' @tap.stop="openSex">
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj' v-if=" sex_name==''">{{$t('请选择')}}</text><text
                class='editInfo_fd1_3_c1_c0_c0_ijjj' v-if=" sex_name!=''">{{sex_name}}</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between editInfo_fd1_3_c1_ijjj'>
            <view class='flex flex-wrap align-center'>
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj'>{{$t('年龄')}}</text>
            </view>
            <view class='flex flex-wrap align-center'>
              <benben-input class='editInfo_fd1_3_c5_c1_c0_ijjj' type="number" :placeholder="$t('请输入')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='false'
                placeholder-style="color:rgba(191, 191, 191, 1);font-size:28rpx" v-model="age" />
              <!--   <text class='editInfo_fd1_3_c1_c0_c0_ijjj' v-if=" dataInfo.age==''">{{$t('请选择')}}</text><text
                class='editInfo_fd1_3_c1_c0_c0_ijjj' v-if=" dataInfo.age!=''">{{dataInfo.age}}</text> -->
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between editInfo_fd1_3_c1_ijjj'>
            <view class='flex flex-wrap align-center'>
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj'>{{$t('身高')}}</text>
            </view>
            <view class='flex flex-wrap align-center' @tap.stop="popupShow1749435183029=true">
              <benben-input class='editInfo_fd1_3_c5_c1_c0_ijjj' type="number" :placeholder="$t('请输入')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='true'
                placeholder-style="color:rgba(191, 191, 191, 1);font-size:28rpx" v-model="height" />
              <text class='editInfo_fd1_3_c5_c1_c1_ijjj'>cm</text>
            </view>
          </view>
          <view class='flex flex-wrap align-center justify-between editInfo_fd1_3_c1_ijjj' style="border-bottom: none;">
            <view class='flex flex-wrap align-center'>
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj'>{{$t('体重')}}</text>
            </view>
            <view class='flex flex-wrap align-center' @tap.stop="popupShow1766038827493=true">
              <benben-input class='editInfo_fd1_3_c5_c1_c0_ijjj' type="number" :placeholder="$t('请输入')"
                confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='true'
                placeholder-style="color:rgba(191, 191, 191, 1);font-size:28rpx" v-model="weight" />
              <text class='editInfo_fd1_3_c5_c1_c1_ijjj'>kg</text>
            </view>
          </view>

        </view>
        <view class="flex flex-direction align-stretch shanchang_box">
          <view class='flex flex-wrap align-center justify-between editInfo_fd1_3_c1_ijjj' @tap.stop="handleJumpDiy"
            data-type="navigateTo" style="border-bottom: none;"
            :data-url="`/pages/dazi/expertiseField/expertiseField?tip_id=${dataInfo.freeinterestsandhobbies_id?dataInfo.freeinterestsandhobbies_id:''}`">
            <view class='flex flex-wrap align-center'>
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj'>{{$t('擅长领域')}}</text>
            </view>
            <view class='flex flex-wrap align-center'>
              <text class='editInfo_fd1_3_c1_c0_c0_ijjj'>{{$t('请选择')}}</text>
              <image class='editInfo_fd1_3_c2_c1_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"175.png"'></image>
            </view>
          </view>
          <view class='flex flex-wrap align-center'>
            <view class='flex flex-wrap align-center editInfo_fd1_3_c8_c0_ijjj'
              v-for="(item,index) in freeinterestsandhobbies_tag_name">
              <text>{{item}}</text>
            </view>
          </view>
        </view>

        <view class='flex flex-wrap align-center editInfo_fd1_4_ijjj'>
        </view>
        <view class='flex flex-wrap align-center editInfo_fd1_5_ijjj'>
          <button class='editInfo_fd1_5_c0_ijjj' @tap.stop="saveFunc()">{{$t('保存')}}</button>
        </view>
      </view>

      <!---flex布局flex布局结束-->
      <benben-popup v-model="popupShow1749433204201" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局2flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch editInfo_fd2_0_ijjj'>
            <view class='flex flex-wrap align-center justify-between'>
              <text class='editInfo_fd2_0_c0_c0_ijjj' @tap.stop="popupShow1749433204201=false">{{$t('取消')}}</text>
              <text class='editInfo_fd2_0_c0_c1_ijjj' @tap.stop="popupShow1749433204201=false">{{$t('确认')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-center editInfo_fd2_0_c1_ijjj'>
              <text>{{$t('性别是最重要的信息，只可更改1次！请谨慎更改！')}}</text>
            </view>
            <view class='flex flex-wrap align-center editInfo_fd2_0_c2_ijjj'>
              <benben-select-diy ref="showSelectPopup1749433930121"
                class-text='align-center justify-between flex editInfo_fd2_0_c2_c0_ijjj' :items.sync="sexList"
                v-model="sex_id" :label.sync="sex_name" default-type="id" default-label="name" :allow-cancel='true'
                type="radio" :disabled='false'>
                <benben-select-item v-for='(item,key0) in sexList' :hand-value='item.id' :key='key0'>
                  <template #selected>
                    <view class='flex flex align-center editInfo_fd2_0_c2_c0_c0_ijjj'>
                      <image class='editInfo_fd2_0_c2_c0_c0_c0_ijjj' mode="aspectFit" :src='item.image'></image>
                      <image class='editInfo_fd2_0_c2_c0_c0_c1_ijjj' mode="aspectFit" :src='STATIC_URL+"254.png"'>
                      </image>
                    </view>
                  </template><template #no-selected>
                    <view class='flex flex align-center'>
                      <image class='editInfo_fd2_0_c2_c0_c0_c0_ijjj' mode="aspectFit" :src='item.image'></image>
                    </view>
                  </template></benben-select-item></benben-select-diy>
            </view>
          </view>
        </view>

        <!---flex布局2flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749435183029" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局3flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch editInfo_fd3_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center editInfo_fd3_0_c0_ijjj'>
              <text class='editInfo_fd3_0_c0_c0_ijjj'>{{$t('请输入您的身高')}}</text>
            </view>
            <view class='flex flex-wrap align-start justify-center flex-sub'>
              <view class='flex flex-wrap align-center editInfo_fd3_0_c1_c0_ijjj'>
                <benben-input class='flex-sub editInfo_fd3_0_c1_c0_c0_ijjj' type="number" :placeholder="$t('请输入')"
                  confirm-type="done" :maxlength="-1" :adjust-position='true'
                  placeholder-style="color:rgba(153, 153, 153, 1);font-size:32rpx" v-model="height" />

                <view class='flex  editInfo_fd3_0_c1_c0_c1_ijjj'></view>

                <text class='editInfo_fd3_0_c1_c0_c2_ijjj'>cm</text>
              </view>
            </view>
            <view class='flex flex-wrap align-center editInfo_fd3_0_c2_ijjj'>
              <text class='editInfo_fd3_0_c2_c0_ijjj' @tap.stop="popupShow1749435183029=false">{{$t('取消')}}</text>
              <text class='editInfo_fd3_0_c2_c1_ijjj' @tap.stop="popupShow1749435183029=false">{{$t('确认')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局3flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1766038827493" :mask="true" :mask-close-able="true" mode='center' :z-index='999'>
        <!---flex布局3flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch editInfo_fd4_0_ijjj'>
            <view class='flex flex-wrap align-center justify-center editInfo_fd4_0_c0_ijjj'>
              <text class='editInfo_fd4_0_c0_c0_ijjj'>{{$t('请输入您的体重')}}</text>
            </view>
            <view class='flex flex-wrap align-start justify-center flex-sub'>
              <view class='flex flex-wrap align-center editInfo_fd4_0_c1_c0_ijjj'>
                <benben-input class='flex-sub editInfo_fd4_0_c1_c0_c0_ijjj' type="number" :placeholder="$t('请输入')"
                  confirm-type="done" :maxlength="-1" :adjust-position='true'
                  placeholder-style="color:rgba(153, 153, 153, 1);font-size:32rpx" v-model="weight" />

                <view class='flex  editInfo_fd4_0_c1_c0_c1_ijjj'></view>

                <text class='editInfo_fd4_0_c1_c0_c2_ijjj'>kg</text>
              </view>
            </view>
            <view class='flex flex-wrap align-center editInfo_fd4_0_c2_ijjj'>
              <text class='editInfo_fd4_0_c2_c0_ijjj' @tap.stop="popupShow1766038827493=false">{{$t('取消')}}</text>
              <text class='editInfo_fd4_0_c2_c1_ijjj' @tap.stop="popupShow1766038827493=false">{{$t('确认')}}</text>
            </view>
          </view>
        </view>

        <!---flex布局3flex布局结束-->

      </benben-popup>
      <benben-popup v-model="popupShow1749433204201" :mask="true" :mask-close-able="true" mode='bottom' :z-index='999'>
        <!---flex布局2flex布局开始-->
        <view class="flex benben-flex-layout flex-wrap align-center">
          <view class='flex flex-direction flex-wrap align-stretch editInfo_fd2_0_hief'>
            <view class='flex flex-wrap align-center justify-between'>
              <text class='editInfo_fd2_0_c0_c0_hief' @tap.stop="popupShow1749433204201=false">{{$t('取消')}}</text>
              <text class='editInfo_fd2_0_c0_c1_hief' @tap.stop="popupShow1749433204201=false">{{$t('确认')}}</text>
            </view>
            <view class='flex flex-wrap align-center justify-center editInfo_fd2_0_c1_hief'>
              <text>{{$t('性别是最重要的信息，只可更改1次！请谨慎更改！')}}</text>
            </view>
            <view class='flex flex-wrap align-center editInfo_fd2_0_c2_hief'>
              <benben-select-diy ref="showSelectPopup1749433930121" class-name='align-center justify-between flex'
                class='editInfo_fd2_0_c2_c0_hief flex-sub' :items.sync="sexList" v-model="sex_id" :label.sync="sex_name"
                default-type="id" default-label="name" :allow-cancel='true' type="radio" :disabled='false'>
                <benben-select-item v-for='(item,key0) in sexList' :hand-value='item.id' :key='key0'>
                  <template #selected>
                    <view class='flex flex align-center editInfo_fd2_0_c2_c0_c0_hief'>
                      <image class='editInfo_fd2_0_c2_c0_c0_c0_hief' mode="aspectFit" :src='item.image'></image>
                      <image class='editInfo_fd2_0_c2_c0_c0_c1_hief' mode="aspectFit" :src='STATIC_URL+"254.png"'>
                      </image>
                    </view>
                  </template><template #no-selected>
                    <view class='flex flex align-center'>
                      <image class='editInfo_fd2_0_c2_c0_c0_c0_hief' mode="aspectFit" :src='item.image'></image>
                    </view>
                  </template></benben-select-item></benben-select-diy>
            </view>
          </view>
        </view>

        <!---flex布局2flex布局结束-->

      </benben-popup>


    </view>
  </page-body>
</template>
<script>
  import {
    validate
  } from '@/common/utils/validate.js'

  export default {
    components: {},


    data() {
      return {
        "popupShow1766038827493": false,
        "popupShow1749435183029": false,
        "popupShow1749433204201": false,
        "sexList": [{
          "id": "1",
          "image": "https://zhongtai.zhongbenruanjian.com/imgNew/7845/1554784?1749434405391",
          "name": "男"
        }, {
          "id": "2",
          "image": "https://zhongtai.zhongbenruanjian.com/imgNew/7845/1554785?1749434441518",
          "name": "女"
        }],
        "sex_id": "",
        "sex_name": "",
        "height": "",
        /** audit_status【审核状态 】
         *   pending_review_of_photo_wall【审核中照片墙】
         *   pending_review_avatar【审核中头像】
         *   freepersonalitytags_id【性格标签 id】
         *   freepersonalitytags_name【性格标签】
         *   skill【才艺技能】
         *   follows【关注数量】
         *   fans【粉丝数量】
         *   userlevel_id【会员级别】
         *   service_item_count【服务项目数量】
         *   freeplaymatelevel_name【级别】
         *   order_count【接单量】
         *   good_order【好评率】
         *   distance【距离】
         *   freeplaymatelevel_id【陪玩师等级ID】
         *   freeplaymatelevel_level【等级】
         *   city_lng【经度】
         *   city_lat【纬度】
         *   city_address【详细地址】
         *   city_district【区】
         *   city_city【市】
         *   city_province【省】
         *   user_id【会员列表ID】
         *   member_id【企业id】
         *   is_del【是否删除】
         *   sort【排序】
         *   status【状态】
         *   create_time【创建时间】
         *   update_time【更新时间】
         *   city【接单城市】
         *   is_online【在线状态】
         *   reception_crowd【接待人群】
         *   intro【简介】
         *   weight【体重】
         *   height【身高】
         *   age【年龄】
         *   sex【性别】
         *   album【照片墙】
         *   avatar【达人头像】
         *   nickname【达人昵称】
         *   user_nickname【昵称】
         *   freeinterestsandhobbies_tag_name【兴趣爱好标签】
         *   identification【达人标识】
         *   freeserviceitems_service_name【服务项目】
         *   create_id【创建人】
         *   aid【ID】 **/
        "dataInfo": {
          "aid": "",
          "create_id": "",
          "freeserviceitems_service_name": [],
          "identification": "",
          "freeinterestsandhobbies_tag_name": [],
          "user_nickname": "",
          "nickname": "",
          "avatar": "",
          "album": [],
          "sex": "",
          "age": "",
          "height": "",
          "weight": "",
          "intro": "",
          "reception_crowd": "",
          "is_online": "",
          "city": "",
          "update_time": "",
          "create_time": "",
          "status": "",
          "sort": "",
          "is_del": "",
          "member_id": "",
          "user_id": "",
          "freeserviceitems_id": "",
          "freeinterestsandhobbies_id": "",
          "city_province": "",
          "city_city": "",
          "city_district": "",
          "city_address": "",
          "city_lat": "",
          "city_lng": "",
          "freeplaymatelevel_level": "",
          "freeplaymatelevel_id": "",
          "distance": "",
          "good_order": "",
          "order_count": 0,
          "freeplaymatelevel_name": "",
          "service_item_count": "",
          "userlevel_id": "",
          "fans": "",
          "follows": "",
          "skill": "",
          "freepersonalitytags_name": [],
          "freepersonalitytags_id": "",
          "pending_review_avatar": "",
          "pending_review_of_photo_wall": "",
          "audit_status": ""
        },
        "imgIds": "",
        "address": "",
        "avatar": "",
        "album": [],
        "aid": "2",
        weight: '',
        "videoList": [],
        "video_id": "",
        age: '',
        video: '',
        popupShow1749433204201: false,
        freeinterestsandhobbies_tag_name: [], //擅长领域名称数组
      };
    },
    computed: {

    },
    watch: {},
    onLoad(options) {
      let {
        aid
      } = options
      if (aid !== undefined) this.aid = aid
      this.getnn82c452064f97Func()
      this.diyPageListen()
    },
    onUnload() {
      this.diyOffPageListen()
    },
    onReady() {

    },
    onShow() {

    },
    onHide() {


    },
    onResize() {

    },
    onPullDownRefresh() {

    },
    onReachBottom(e) {

    },
    onPageScroll(e) {

    },
    methods: {
      openSex() {
        if (this.dataInfo.is_sex == 1) {
          return false
        }
        this.popupShow1749433204201 = true
      },
      goLookVideo(item) {
        uni.navigateTo({
          url: '/pages/benben-built-in/playVideo/playVideo?src=' + encodeURIComponent(item.path)
        })
      },
      //查询达人详情
      async getnn82c452064f97Func() {
        //请求方法
        //数据验证


        let datadataInfo = await this.$api.get(global.apiUrls.post682c452064f97, {
          aid: this.aid
        });

        if (datadataInfo.data.code != 1) {
          this.$message.info(datadataInfo.data.msg);
          return
        }
        let infodataInfo = datadataInfo.data;

        this.dataInfo = infodataInfo.data || {}
        if (infodataInfo.data) {
          this.height = infodataInfo.data.height,
            this.weight = infodataInfo.data.weight,
            this.sex_id = infodataInfo.data.sex
          this.age = infodataInfo.data.age
          this.videoList = infodataInfo.data.video_list || []
          this.video_id = JSON.stringify(this.videoList)
          // this.freeinterestsandhobbies_tag_name = infodataInfo.data.freeinterestsandhobbies_tag_name
          this.freeinterestsandhobbies_tag_name = infodataInfo.data.freeinterestsandhobbies_tag_name.map(item => item.tag_name).filter(value => value !== undefined)
          // this.tag_name =

          this.imgIds = JSON.stringify(this.dataInfo.album)
          if (this.sex_id == 1) {
            this.sex_name = '男'
          } else {
            this.sex_name = '女'
          }
          if (this.dataInfo && this.dataInfo.audit_status != '2') {
            this.avatar = this.dataInfo.pending_review_avatar
            this.album = JSON.parse(this.dataInfo.pending_review_of_photo_wall) || []
            this.imgIds = this.dataInfo.pending_review_of_photo_wall

          } else {
            this.avatar = this.dataInfo.avatar
            this.album = this.dataInfo.album
            this.imgIds = JSON.stringify(this.dataInfo.album)
          }
        }


      },
      //保存
      async saveFunc() {
        //请求方法
        //数据验证


        let data68525afbe32bc = await this.$api.dbPost(global.apiUrls.post68525afbe32bc, {
          aid: this.aid,
          avatar: this.avatar,
          album: this.imgIds,
          age: this.age,
          city: this.address,
          sex: this.sex_id,
          nickname: this.dataInfo.nickname,
          height: this.height,
          weight: this.weight,
          freeinterestsandhobbies_id: this.dataInfo.freeinterestsandhobbies_id,
          freepersonalitytags_id: this.dataInfo.freepersonalitytags_id,
          skill: this.dataInfo.skill,
          video_list: this.video_id
        });
        if (!data68525afbe32bc) return
        if (data68525afbe32bc.data.code != 1) {
          this.$message.info(data68525afbe32bc.data.msg);
          return
        }
        let info68525afbe32bc = data68525afbe32bc.data;


        uni.showToast({
          title: this.$t('编辑成功'),
          mask: true,
          icon: 'none',
          duration: 1500
        });
        setTimeout(() => {
          this.$urouter.navigateBack(1);
        }, 500)
      },
      //页面监听
      diyPageListen() {
        uni.$on('changeCaiyi', (data) => {
          this.dataInfo.skill = data;
        });
        uni.$on('chooseAddress', (data) => {
          this.address = data
        })
        uni.$on('reFreshInfo', (data) => {
          this.dataInfo.freeinterestsandhobbies_id = data.id
          this.freeinterestsandhobbies_tag_name = data.name.split(',')
        })

      },
      //注销页面监听
      diyOffPageListen() {
        uni.$off('changeCaiyi');
        uni.$off('chooseAddress');
      }
    }
  };
</script>
<style lang="scss" scoped>
  .page {
    width: 100vw;
    overflow-x: hidden;
    min-height: calc(100vh - var(--benben-window-bottom, 0px));
    background: #FAFAFA;
    background-size: 100% auto;

    .editInfo_fd4_0_ijjj {
      background: #FFFFFF;
      width: 540rpx;
      height: 377rpx;
      border-radius: 24rpx;

      .editInfo_fd4_0_c0_ijjj {
        color: #333333;
        font-size: 30rpx;
        font-weight: 500;
        margin: 32rpx 0rpx 32rpx 0rpx;

        .editInfo_fd4_0_c0_c0_ijjj {
          color: #212121;
          font-size: 36rpx;
          font-weight: 500;
        }
      }

      .editInfo_fd4_0_c1_c0_ijjj {
        background: #FAFAFA;
        background-size: 100% auto;
        border-radius: 8rpx;
        width: 389rpx;
        padding: 24rpx 26rpx 24rpx 26rpx;

        .editInfo_fd4_0_c1_c0_c0_ijjj {
          height: 50rpx;
          color: var(--benbenFontColor0);
          font-size: 32rpx;
          font-weight: 400;
        }

        .editInfo_fd4_0_c1_c0_c1_ijjj {
          width: 1rpx;
          height: 30rpx;
          background: #CECECE;
          margin: 0rpx 10rpx 0rpx 10rpx;
          transform: scaleX(0.5);
        }

        .editInfo_fd4_0_c1_c0_c2_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 400;
          margin: 0rpx 0rpx 0rpx 28rpx;
        }
      }

      .editInfo_fd4_0_c2_ijjj {
        border-top: 1px solid #eee;

        .editInfo_fd4_0_c2_c0_ijjj {
          color: #999999;
          font-size: 32rpx;
          font-weight: 400;
          width: 270rpx;
          height: 94rpx;
          text-align: center;
          line-height: 94rpx;
        }

        .editInfo_fd4_0_c2_c1_ijjj {
          color: #1B8BFA;
          font-size: 32rpx;
          font-weight: 500;
          width: 260rpx;
          height: 94rpx;
          text-align: center;
          line-height: 94rpx;
          border-left: 1px solid #eee;
        }
      }
    }

    .editInfo_fd3_0_ijjj {
      background: #FFFFFF;
      width: 540rpx;
      height: 377rpx;
      border-radius: 24rpx;

      .editInfo_fd3_0_c0_ijjj {
        color: #333333;
        font-size: 30rpx;
        font-weight: 500;
        margin: 32rpx 0rpx 32rpx 0rpx;

        .editInfo_fd3_0_c0_c0_ijjj {
          color: #212121;
          font-size: 36rpx;
          font-weight: 500;
        }
      }

      .editInfo_fd3_0_c1_c0_ijjj {
        background: #FAFAFA;
        background-size: 100% auto;
        border-radius: 8rpx;
        width: 389rpx;
        padding: 24rpx 26rpx 24rpx 26rpx;

        .editInfo_fd3_0_c1_c0_c0_ijjj {
          height: 50rpx;
          color: var(--benbenFontColor0);
          font-size: 32rpx;
          font-weight: 400;
        }

        .editInfo_fd3_0_c1_c0_c1_ijjj {
          width: 1rpx;
          height: 30rpx;
          background: #CECECE;
          margin: 0rpx 10rpx 0rpx 10rpx;
          transform: scaleX(0.5);
        }

        .editInfo_fd3_0_c1_c0_c2_ijjj {
          color: #333333;
          font-size: 32rpx;
          font-weight: 400;
          margin: 0rpx 0rpx 0rpx 28rpx;
        }
      }

      .editInfo_fd3_0_c2_ijjj {
        border-top: 1px solid #eee;

        .editInfo_fd3_0_c2_c0_ijjj {
          color: #999999;
          font-size: 32rpx;
          font-weight: 400;
          width: 270rpx;
          height: 94rpx;
          text-align: center;
          line-height: 94rpx;
        }

        .editInfo_fd3_0_c2_c1_ijjj {
          color: #1B8BFA;
          font-size: 32rpx;
          font-weight: 500;
          width: 260rpx;
          height: 94rpx;
          text-align: center;
          line-height: 94rpx;
          border-left: 1px solid #eee;
        }
      }
    }

    .editInfo_fd2_0_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      border-radius: 24rpx 24rpx 0rpx 0rpx;
      width: 100%;
      padding: 40rpx 33rpx 40rpx 33rpx;

      .editInfo_fd2_0_c0_c0_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 400;
      }

      .editInfo_fd2_0_c0_c1_ijjj {
        color: #8262F6;
        font-size: 28rpx;
        font-weight: 500;
      }

      .editInfo_fd2_0_c1_ijjj {
        color: #FF2A3E;
        font-size: 24rpx;
        font-weight: 400;
        margin: 40rpx 0rpx 60rpx 0rpx;
      }

      .editInfo_fd2_0_c2_ijjj {
        padding: 0rpx 113rpx 0rpx 113rpx;

        .editInfo_fd2_0_c2_c0_c0_ijjj {
          position: relative;

          .editInfo_fd2_0_c2_c0_c0_c1_ijjj {
            width: 40rpx;
            height: 40rpx;
            border-radius: 0rpx;
            position: absolute;
            right: 0rpx;
            bottom: 0rpx;
          }
        }
      }
    }

    .editInfo_fd2_0_c2_c0_c0_c0_ijjj {
      width: 118rpx;
      height: 118rpx;
      border-radius: 0rpx;
    }

    .editInfo_fd1_0_ijjj {
      margin: 16rpx 0rpx 0rpx 0rpx;
      background: #FFFFFF;
      background-size: 100% auto;
      padding: 36rpx 26rpx 36rpx 26rpx;

      .editInfo_fd1_0_c1_c0_ijjj {
        position: relative;



        .editInfo_fd1_0_c1_c0_c1_image_ijjj {
          width: 88rpx;
          height: 88rpx;
          border-radius: 44rpx;
        }
      }

      .editInfo_fd1_0_c1_c1_ijjj {
        width: 28rpx;
        height: 28rpx;
        border-radius: 0rpx;
        margin: 0rpx 0rpx 0rpx 24rpx;
      }
    }

    .editInfo_fd1_0_c1_c0_c0_ijjj {
      width: 72rpx;
      height: 28rpx;
      border-radius: 0rpx;
      position: absolute;
      left: calc(50% - 18px);
      bottom: 0rpx;
      z-index: 2;
    }


    .editInfo_fd1_0_c0_c0_ijjj {
      color: #212121;
      font-size: 32rpx;
      font-weight: 500;
      margin: 0rpx 0rpx 7rpx 0rpx;
    }

    .editInfo_fd1_0_c0_c1_ijjj {
      color: #A1A1A1;
      font-size: 24rpx;
      font-weight: 400;
    }

    .editInfo_fd1_0_c1_c0_c1_icon_ijjj {
      top: 0rpx;
      right: 0rpx;
      z-index: 1;
      color: #ff5536;
    }

    .editInfo_fd1_1_c0_ijjj {
      margin: 0rpx 0rpx 30rpx 0rpx;
    }

    .editInfo_fd1_1_c10_ijjj {
      margin: 0rpx 30rpx 32rpx 0rpx;
    }

    .editInfo_fd1_1_c101_ijjj {
      width: 160rpx;
      height: 160rpx;
      border-radius: 8rpx;
    }

    .editInfo_fd1_1_c11_ijjj {
      width: 160rpx;
      height: 160rpx;
      margin: 0rpx 30rpx 32rpx 0rpx;
    }

    .editInfo_fd1_3_ijjj {
      margin: 16rpx 0rpx 0rpx 0rpx;
      background: #FFFFFF;
      background-size: 100% auto;
      padding: 0rpx 26rpx 0rpx 26rpx;

      .editInfo_fd1_3_c0_ijjj {
        color: #212121;
        font-size: 28rpx;
        font-weight: 500;
        margin: 32rpx 0rpx 0rpx 0rpx;
      }


    }

    .editInfo_fd1_3_c8_c0_ijjj {
      border-radius: 16rpx 16rpx 16rpx 16rpx;
      background: #F0EFEF;
      padding: 13rpx 24rpx 13rpx 24rpx;
      color: #333333;
      font-size: 24rpx;
      font-weight: 500;
      margin: 0rpx 20rpx 20rpx 0rpx;
    }

    .editInfo_fd1_3_c1_ijjj {
      padding: 32rpx 0rpx 32rpx 0rpx;
      border-bottom: 1px solid #eee;

      .editInfo_fd1_3_c1_c1_c0_ijjj {
        height: 50rpx;
        text-align: right;
        color: #212121;
        font-size: 28rpx;
        font-weight: 700;
      }
    }

    .editInfo_fd1_3_c1_c0_c0_ijjj {
      color: #212121;
      font-size: 28rpx;
      font-weight: 700;
    }

    .editInfo_fd1_3_c2_c1_c1_ijjj {
      width: 28rpx;
      height: 28rpx;
      border-radius: 0rpx;
      margin: 0rpx 7rpx 0rpx 0rpx;
    }

    .editInfo_fd1_3_c5_c1_c0_ijjj {
      text-align: right;
    }

    .editInfo_fd1_3_c5_c1_c1_ijjj {
      color: #333333;
      font-size: 28rpx;
      font-weight: 700;
      margin: 0rpx 0rpx 0rpx 16rpx;
    }

    .editInfo_fd1_4_ijjj {
      width: 100%;
      height: 200rpx;
    }

    .editInfo_fd1_5_ijjj {
      background: #FFFFFF;
      background-size: 100% auto;
      position: fixed;
      left: 0rpx;
      bottom: calc(0rpx + var(--benben-window-bottom, 0px));
      padding: 20rpx 0rpx 48rpx 32rpx;
      width: 100%;

      .editInfo_fd1_5_c0_ijjj {
        border-radius: 44rpx;
        width: 686rpx;
        line-height: 88rpx;
        font-size: 32rpx;
        background: #1B8BFA;
        color: #FFFFFF;
        height: 88rpx;
        font-weight: 500;
      }
    }

    .editInfo_flex_0_ijjj {
      width: 750rpx;
      height: 88rpx;
      overflow: hidden;
      z-index: 10;
      top: 0rpx;
      background: #fff;
      background-size: 100% auto !important;

      .editInfo_fd0_0_ijjj {
        padding: 0rpx 32rpx 0rpx 32rpx;

        .editInfo_fd0_0_c1_c0_ijjj {
          font-size: 36rpx;
          font-weight: 700;
          color: #333333;
          line-height: 50rpx;
        }
      }
    }

    .editInfo_fd0_0_c0_ijjj {
      width: 120rpx;

      .editInfo_fd0_0_c0_c0_ijjj {
        font-size: 36rpx;
        color: #333;
      }
    }
  }

  ::v-deep .editInfo_fd2_0_c2_c0_ijjj {
    width: 100%;
  }

  .shanchang_box {
    background: #FFFFFF;
    padding: 0 32rpx;
    margin-top: 24rpx;
  }

  .flex_icon_fd1_0_ijhd {
    color: #ff5536;
    position: absolute;
    right: 0;
    top: 0;
  }

  .flex_file_fd1_0_ijhd {
    margin-right: 30rpx;
    margin-bottom: 32rpx;
  }

  .play_video {
    width: 48rpx;
    height: 48rpx;
    position: absolute;
    left: calc(50% - 12px);
    top: calc(50% - 12px);
  }
  .editInfo_fd2_0_hief {
    background: #FFFFFF;
    background-size: 100% auto;
    border-radius: 24rpx 24rpx 0rpx 0rpx;
    width: 100%;
    padding: 40rpx 33rpx 40rpx 33rpx;

    .editInfo_fd2_0_c0_c0_hief {
      color: #212121;
      font-size: 28rpx;
      font-weight: 400;
    }

    .editInfo_fd2_0_c0_c1_hief {
      color: #8262F6;
      font-size: 28rpx;
      font-weight: 500;
    }

    .editInfo_fd2_0_c1_hief {
      color: #FF2A3E;
      font-size: 24rpx;
      font-weight: 400;
      margin: 40rpx 0rpx 60rpx 0rpx;
    }

    .editInfo_fd2_0_c2_hief {
      padding: 0rpx 113rpx 0rpx 113rpx;

      .editInfo_fd2_0_c2_c0_c0_hief {
        position: relative;

        .editInfo_fd2_0_c2_c0_c0_c1_hief {
          width: 40rpx;
          height: 40rpx;
          border-radius: 0rpx;
          position: absolute;
          right: 0rpx;
          bottom: 0rpx;
        }
      }
    }
  }
  .editInfo_fd2_0_c2_c0_c0_c0_hief {
    width: 118rpx;
    height: 118rpx;
    border-radius: 0rpx;
  }
</style>
