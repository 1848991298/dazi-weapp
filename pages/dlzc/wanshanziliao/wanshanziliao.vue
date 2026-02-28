<template>
    <page-body   >
        <view class="page" >
    <view class="flex benben-position-layout flex flex-wrap align-center wanshanziliao_flex_0_ijjj"    :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
            <view   class='flex flex-wrap align-center justify-between flex-sub wanshanziliao_fd0_0_ijjj'      >
            <view   class='flex flex-wrap align-center wanshanziliao_fd0_0_c0_ijjj'   @tap.stop="handleJumpDiy" data-type="back" data-url="1"   >
        </view>
    <view   class='flex flex-wrap align-stretch justify-center'      >
        </view>
    <view   class='flex flex-wrap align-center justify-end wanshanziliao_fd0_0_c0_ijjj'      >
        </view>
</view>

        </view>
<view :style="{height: (88+StatusBarRpx)+'rpx'}"  ></view>
<!---flex布局flex布局开始-->
 <view class="flex flex-direction flex-wrap align-center benben-flex-layout wanshanziliao_flex_1_ijjj"    >
            <view   class='flex flex-wrap align-center wanshanziliao_fd1_0_ijjj'      >
        <benben-image-upload :path.sync="avatar" :img-id.sync="avatar" :is-cropping="true" :is-show-clean="true" atype="upload" img-from="all" cropping-types="settled" cropping-width="200" cropping-height="200"  class="upload position-relative">
    <benben-clean-icon v-if="avatar" class='fu-iconfont2 position-absolute wanshanziliao_fd1_0_c0_icon_ijjj'   hand-name="benben-image-upload" hand-method="delImage">&#xE8E7;</benben-clean-icon>
     <image class=" wanshanziliao_fd1_0_c0_image_ijjj" mode="aspectFit"  :src="avatar ? avatar : STATIC_URL+'171.jpg'"></image>
</benben-image-upload>
<image class='wanshanziliao_fd1_0_c1_ijjj'  mode="aspectFit"  :src='STATIC_URL+"170.png"'></image>
</view>
    <view   class='flex flex-wrap align-center wanshanziliao_fd1_1_ijjj'      >
        <text class='wanshanziliao_fd1_1_c0_ijjj'  >{{$t('性别')}}</text>
    <benben-select-diy ref="showSelectPopup1748920325226" class-text='align-center justify-center flex'   :items.sync="sexList" v-model="sex_id"  default-type="id" default-label="name" :allow-cancel='false' type="radio" :disabled='false'  >
    <benben-select-item v-for = '(item,key0) in sexList' :hand-value='item.id' :key='key0'>
        <template #selected>    <view   class='flex align-center justify-center flex wanshanziliao_fd1_1_c1_c0_ijjj'      >
        <image class='wanshanziliao_fd1_1_c1_c0_c0_ijjj'  mode="aspectFit"  :src='item.image'></image>
<text class='wanshanziliao_fd1_1_c1_c0_c1_ijjj'  >{{item.name}}</text>
</view>
</template><template #no-selected>    <view   class='flex align-center justify-center flex wanshanziliao_fd1_1_c1_c1_ijjj'      >
        <image class='wanshanziliao_fd1_1_c1_c0_c0_ijjj'  mode="aspectFit"  :src='item.image'></image>
<text class='wanshanziliao_fd1_1_c1_c0_c1_ijjj'  >{{item.name}}</text>
</view>
</template></benben-select-item></benben-select-diy>
</view>
    <view   class='flex flex-wrap align-center wanshanziliao_fd1_1_ijjj'      >
        <text class='wanshanziliao_fd1_1_c0_ijjj'  >{{$t('昵称')}}</text>
<benben-input class='flex-sub wanshanziliao_fd1_2_c1_ijjj'   type="text" :placeholder="$t('请输入')" confirm-type="done" :maxlength="8" :adjust-position='true' placeholder-style="color:rgba(153, 153, 153, 1);font-size:28rpx"  v-model="nickname" />
    <view   class='flex flex-wrap align-center'   @tap.stop="geter84263eace81cFunc()"   >
        <image class='wanshanziliao_fd1_2_c2_c0_ijjj'  mode="aspectFit"  :src='STATIC_URL+"174.png"'></image>
<text class='wanshanziliao_fd1_2_c2_c1_ijjj'  >{{$t('随机')}}</text>
</view>
</view>
    <view   class='flex flex-wrap align-center wanshanziliao_fd1_1_ijjj'   @tap.stop="pickerDiy1748921597928=true"   >
        <text class='wanshanziliao_fd1_1_c0_ijjj'  >{{$t('生日')}}</text>
<benben-input class='flex-sub wanshanziliao_fd1_2_c1_ijjj'   type="text" :placeholder="$t('请设置生日')" confirm-type="done" :maxlength="-1" :adjust-position='true' :disabled='true' placeholder-style="color:rgba(153, 153, 153, 1);font-size:28rpx"  v-model="birthday" />
    <view   class='flex flex-wrap align-center'      >
        <image class='wanshanziliao_fd1_3_c2_c0_ijjj'  mode="aspectFit"  :src='STATIC_URL+"175.png"'></image>
</view>
</view>
<button class='wanshanziliao_fd1_4_ijjj'  @tap.stop="getancb54af125f1cFunc()"  >{{$t('完成')}}</button>
</view>
        
<!---flex布局flex布局结束-->
<!--生日选择器开始 -->
        <benben-picker class="" ref="benbenWritePickerCodepicker2" :visible.sync="pickerDiy1748921597928" :value.sync='birthday'  mode='date' :picker-height='88' :current='true' :mask-show='true' fields='day' :timeout='true' start-year='1900-01-01' end-year='现在'  >
            <template #picker-header>
        <view   class='flex flex-wrap align-center justify-between wanshanziliao_picker2_0_ijjj'      >
        <text class='wanshanziliao_picker2_0_c0_ijjj'  @tap="$refs.benbenWritePickerCodepicker2.cancel()" >{{$t('取消')}}</text>
<text   ></text>
<text class='wanshanziliao_picker2_0_c2_ijjj'  @tap="$refs.benbenWritePickerCodepicker2.pickerConfirm()" >{{$t('确认')}}</text>
</view>
</template>
        </benben-picker>
<!--生日选择器结束 -->
    
    
        </view>
    </page-body>
</template>
<script>
    import {validate} from '@/common/utils/validate.js'
    
    export default {
        components:{},
        
        
        data(){
			return {"pickerDiy1748921597928":false,"sexList":[{"id":"1","name":"男生","image":"https://zhongtai.zhongbenruanjian.com/imgNew/7845/1542151?1748920725963"},{"id":"2","name":"女生","image":"https://zhongtai.zhongbenruanjian.com/imgNew/7845/1542152?1748920774170"}],"sex_id":"","birthday":"","avatar":"","nickname":""};
		},
		computed:{
            
		},
		watch:{},
		onLoad(options){
            this.geter84263eace81cFunc()
this.getntc78c4772da97Func()
		},
        onUnload() {
                
        },
		onReady(){
            
		},
		onShow(){
            
		},
		onHide(){
            
            
		},
		onResize(){
            
		},
		onPullDownRefresh(){
            
		},
		onReachBottom(e){
            
		},
		onPageScroll(e){
            
		},
		methods:{
            
            
                            //设置中心-修改用户资料
                async getancb54af125f1cFunc(){
                                if(!validate(this.avatar,'require')){
                 this.$message.info(this.$t('请上传头像'));
                 return false;
            }
            if(!validate(this.nickname,'require')){
                 this.$message.info(this.$t('请输入昵称'));
                 return false;
            }
            if(!validate(this.sex_id,'require')){
                 this.$message.info(this.$t('请选择性别'));
                 return false;
            }
            if(!validate(this.birthday,'require')){
                 this.$message.info(this.$t('请选择生日'));
                 return false;
            }
    //请求方法
    //数据验证
    
    
  let data5cb54af125f1c = await this.$api.dbPost(global.apiUrls.post5cb54af125f1c, {
    avatar:this.avatar,nickname:this.nickname,gender:this.sex_id,birthday:this.birthday
  });
  if(!data5cb54af125f1c) return
  if (data5cb54af125f1c.data.code != 1) {
    this.$message.info(data5cb54af125f1c.data.msg);
    return
  } 
  let info5cb54af125f1c = data5cb54af125f1c.data;
  
  
    this.$urouter.switchTab(`/pages/tabBar/homepage/homepage`);
                },
                //获取随机昵称
                async geter84263eace81cFunc(){
                        //请求方法
    //数据验证
    
    
  let datanickname = await this.$api.post(global.apiUrls.post684263eace81c, {
    
  });
  
  if (datanickname.data.code != 1) {
    this.$message.info(datanickname.data.msg);
    return
  } 
  let infonickname = datanickname.data;
  this.nickname = infonickname.data.nickname
  
                },
                //个人中心-获取会员详细信息
                async getntc78c4772da97Func(){
                        //请求方法
    //数据验证
    
    
  let dataavatar = await this.$api.get(global.apiUrls.post5c78c4772da97, {
    
  });
  
  if (dataavatar.data.code != 1) {
    this.$message.info(dataavatar.data.msg);
    return
  } 
  let infoavatar = dataavatar.data;
  this.avatar = infoavatar.data.avatar
  
                }
		}
    };
</script> 
<style lang="scss" scoped>
           .page{
            width: 100vw;
            overflow-x: hidden;
            min-height: calc(100vh - var(--benben-window-bottom,0px));
            background:#F0F9FF;background-size: 100% auto;
            .wanshanziliao_picker2_0_ijjj{
        padding:0rpx 32rpx 0rpx 32rpx;line-height:88rpx;border-radius:25rpx 25rpx 0rpx 0rpx;border-bottom:1px solid #eee;background:#fff;background-size:100% auto !important;
        .wanshanziliao_picker2_0_c0_ijjj{
        color:#BFBFBF;font-size:32rpx;font-weight:400;
    }    .wanshanziliao_picker2_0_c2_ijjj{
        color:#8262F6;font-size:32rpx;font-weight:400;
    }}
    .wanshanziliao_flex_1_ijjj{
        padding:0rpx 60rpx 0rpx 60rpx;
        .wanshanziliao_fd1_0_ijjj{
        width:217rpx;height:217rpx;position:relative;margin:170rpx 0rpx 70rpx 0rpx;
        .wanshanziliao_fd1_0_c0_icon_ijjj{
        top:0rpx;right:0rpx;z-index:10;color:#ff5536;
    }    .wanshanziliao_fd1_0_c0_image_ijjj{
        width:217rpx;height:217rpx;border-radius:103rpx;
    }    .wanshanziliao_fd1_0_c1_ijjj{
        width:48rpx;height:48rpx;border-radius:0rpx;position:absolute;right:15rpx;bottom:5rpx;
    }}    .wanshanziliao_fd1_4_ijjj{
        border-radius:49rpx;width:625rpx;line-height:88rpx;font-size:32rpx;background:#8262F6;color:#FFFFFF;height:88rpx;font-weight:500;margin:67rpx 0rpx 0rpx 0rpx;
    }}
    .wanshanziliao_fd1_1_ijjj{
        width:100%;background:#FFFFFF;background-size:100% auto;border-radius:16rpx;padding:35rpx 40rpx 35rpx 40rpx;margin:0rpx 0rpx 42rpx 0rpx;
        .wanshanziliao_fd1_1_c1_c0_ijjj{
        background:#F0F9FF;width:141rpx;height:62rpx;margin:0rpx 32rpx 0rpx 0rpx;
    }    .wanshanziliao_fd1_1_c1_c1_ijjj{
        background:#FFF5F9;width:141rpx;height:62rpx;margin:0rpx 32rpx 0rpx 0rpx;
    }}
    .wanshanziliao_fd1_1_c0_ijjj{
        color:#333333;font-size:32rpx;font-weight:500;margin:0rpx 50rpx 0rpx 0rpx;
    }
    .wanshanziliao_fd1_1_c1_c0_c0_ijjj{
        width:25rpx;height:25rpx;border-radius:0rpx;margin:0rpx 8rpx 0rpx 0rpx;
    }
    .wanshanziliao_fd1_1_c1_c0_c1_ijjj{
        color:#333333;font-size:28rpx;font-weight:400;
    }
    .wanshanziliao_fd1_2_c1_ijjj{
        height:50rpx;font-size:28rpx;color:rgba(153, 153, 153, 1);
    }
    .wanshanziliao_fd1_2_c2_c0_ijjj{
        width:26rpx;height:26rpx;border-radius:0rpx;
    }
    .wanshanziliao_fd1_2_c2_c1_ijjj{
        color:#8262F6;font-size:28rpx;font-weight:400;margin:0rpx 0rpx 0rpx 16rpx;
    }
    .wanshanziliao_fd1_3_c2_c0_ijjj{
        width:15rpx;height:27rpx;border-radius:0rpx;
    }
    .wanshanziliao_flex_0_ijjj{
        width:750rpx;height:88rpx;overflow:hidden;z-index:10;top:0rpx;background:#F0F9FF;background-size:100% auto !important;
        .wanshanziliao_fd0_0_ijjj{
        padding:0rpx 32rpx 0rpx 32rpx;
    }}
    .wanshanziliao_fd0_0_c0_ijjj{
        width:120rpx;
    }}
</style>