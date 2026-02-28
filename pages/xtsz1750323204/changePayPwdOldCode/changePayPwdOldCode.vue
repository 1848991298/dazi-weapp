<template>
    <page-body   >
        <view class="page" >
    <view class="flex benben-position-layout flex flex-wrap align-center changePayPwdOldCode_flex_0_ijjj"    :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
            <view   class='flex flex-wrap align-center justify-between flex-sub changePayPwdOldCode_fd0_0_ijjj'      >
            <view   class='flex flex-wrap align-center changePayPwdOldCode_fd0_0_c0_ijjj'   @tap.stop="handleJumpDiy" data-type="back" data-url="1"   >
        <text class='fu-iconfont2  changePayPwdOldCode_fd0_0_c0_c0_ijjj'    >&#xE794;</text>
</view>
    <view   class='flex flex-wrap align-stretch justify-center'      >
        </view>
    <view   class='flex flex-wrap align-center justify-end changePayPwdOldCode_fd0_0_c0_ijjj'      >
        </view>
</view>

        </view>
<view :style="{height: (88+StatusBarRpx)+'rpx'}"  ></view>

 <view class="flex flex-direction flex-wrap align-center benben-flex-layout"    >
            <view   class='flex flex-wrap align-center changePayPwdOldCode_fd1_0_ijjj'      >
        <text class='changePayPwdOldCode_fd1_0_c0_ijjj'  >1</text>
    <view   class='flex flex-wrap align-center changePayPwdOldCode_fd1_0_c1_ijjj'      >
        </view>
<text class='changePayPwdOldCode_fd1_0_c2_ijjj'  >2</text>
    <view   class='flex flex-wrap align-center changePayPwdOldCode_fd1_0_c1_ijjj'      >
        </view>
<text class='changePayPwdOldCode_fd1_0_c2_ijjj'  >3</text>
</view>
<text class='changePayPwdOldCode_fd1_1_ijjj'  >{{$t('修改支付密码')}}</text>
    <view   class='flex flex-wrap align-center'      >
        <text class='changePayPwdOldCode_fd1_2_c0_ijjj'  >{{$t('请输入支付密码')}}</text>
<text class='changePayPwdOldCode_fd1_2_c1_ijjj'  >{{$t('以验证身份')}}</text>
</view>
<benben-digital-password  :box-num='6' mode='password' class-text='flex flex align-center justify-center changePayPwdOldCode_fd1_3_ijjj'  @confirm="checkPasswordFunc()"  v-model="oldPassword">
<template #default="{ content, active, index }">
<view :key="index" v-if="active" class="flex align-center justify-center active-digital-password changePayPwdOldCode_flex_password_active_fd1_3_ijjj" >
  {{ content }}
</view>
<view :key="index" v-else class="flex align-center justify-center changePayPwdOldCode_flex_password_noActive_fd1_3_ijjj" >
  {{ content }}
</view>
</template>
</benben-digital-password>
    <view   class='flex flex-wrap align-center changePayPwdOldCode_fd1_4_ijjj'      >
        <text class='changePayPwdOldCode_fd1_4_c0_ijjj'  >{{$t('支付密码为6位数字，用户提现、设置密保、添加银行卡等操作，可保障资金安全')}}</text>
</view>
</view>
        

    
    
        </view>
    </page-body>
</template>
<script>
    import {validate} from '@/common/utils/validate.js'
    
    export default {
        components:{},
        
        
        data(){
			return {/** oldPassword【旧支付密码】 **/ "oldPassword":"",/** falg【是否已设置支付密码0 未设置 1 已设置】 **/ "dataBack":{"falg":0}};
		},
		computed:{
            
		},
		watch:{},
		onLoad(options){
            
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
            
            
                            //校验支付密码
                async checkPasswordFunc(){
                                if(!validate(this.oldPassword,'require')){
                 this.$message.info(this.$t('请输入支付密码'));
                 return false;
            }
            if(!validate(this.oldPassword,'length','6')){
                 this.$message.info(this.$t('请输入6位密码'));
                 return false;
            }
    //请求方法
    //数据验证
    
    
  let datadataBack = await this.$api.post(global.apiUrls.post5f64a4d364b44, {
    pay_password:this.oldPassword
  });
  
  if (datadataBack.data.code != 1) {
    this.$message.info(datadataBack.data.msg);
    return
  } 
  let infodataBack = datadataBack.data;
  this.dataBack = infodataBack.data
  
    this.$urouter.navigateTo(`/pages/xtsz1750323204/againSetUpPayPwd/againSetUpPayPwd?type=1&oldPayPwd=${this.oldPassword}`);
                }
		}
    };
</script> 
<style lang="scss" scoped>
           .page{
            width: 100vw;
            overflow-x: hidden;
            min-height: calc(100vh - var(--benben-window-bottom,0px));
            background:#FAFAFA;background-size: 100% auto;
            .changePayPwdOldCode_fd1_0_ijjj{
        margin:144rpx 0rpx 55rpx 0rpx;
        .changePayPwdOldCode_fd1_0_c0_ijjj{
        line-height:36rpx;font-size:32rpx;font-weight:500;color:#FFFFFF;border-radius:50rpx 50rpx 50rpx 50rpx;background:var(--benbenbgColor3);background-size:100% auto !important;padding:8rpx 16rpx 8rpx 16rpx;
    }}
    .changePayPwdOldCode_fd1_0_c1_ijjj{
        width:118rpx;height:4rpx;border-radius:0rpx 0rpx 0rpx 0rpx;background:var(--benbenbgColor2);
    }
    .changePayPwdOldCode_fd1_0_c2_ijjj{
        line-height:36rpx;font-size:32rpx;font-weight:500;color:var(--benbenFontColor1);border-radius:50rpx 50rpx 50rpx 50rpx;background:var(--benbenbgColor2);background-size:100% auto !important;padding:8rpx 16rpx 8rpx 16rpx;
    }
    .changePayPwdOldCode_fd1_1_ijjj{
        font-size:40rpx;font-weight:500;color:var(--benbenFontColor0);
    }
    .changePayPwdOldCode_fd1_2_c0_ijjj{
        line-height:36rpx;font-size:24rpx;font-weight:400;color:var(--benbenFontColor0);margin:24rpx 6rpx 54rpx 0rpx;
    }
    .changePayPwdOldCode_fd1_2_c1_ijjj{
        line-height:36rpx;font-size:24rpx;font-weight:400;color:var(--benbenFontColor0);margin:24rpx 0rpx 54rpx 6rpx;
    }
    .changePayPwdOldCode_flex_password_active_fd1_3_ijjj{
        width:96rpx;height:140rpx;margin:0rpx 10rpx 0rpx 10rpx;border-radius:8rpx;background:var(--benbenbgColor2);background-size:100% auto;color:var(--benbenFontColor0);border:1px solid #eee;
    }
    .changePayPwdOldCode_flex_password_noActive_fd1_3_ijjj{
        width:96rpx;height:140rpx;margin:0rpx 10rpx 0rpx 10rpx;background:var(--benbenbgColor2);background-size:100% auto;border-radius:8rpx;color:var(--benbenFontColor0);border:1px solid #eee;
    }
    .changePayPwdOldCode_fd1_4_ijjj{
        margin:32rpx 0rpx 0rpx 0rpx;
        .changePayPwdOldCode_fd1_4_c0_ijjj{
        text-align:center;padding:0rpx 68rpx 0rpx 68rpx;font-size:24rpx;color:var(--benbenFontColor2);
    }}
    .changePayPwdOldCode_flex_0_ijjj{
        width:750rpx;height:88rpx;overflow:hidden;z-index:10;top:0rpx;background:transparent;background-size:100% auto !important;
        .changePayPwdOldCode_fd0_0_ijjj{
        padding:0rpx 32rpx 0rpx 32rpx;
    }}
    .changePayPwdOldCode_fd0_0_c0_ijjj{
        width:120rpx;
        .changePayPwdOldCode_fd0_0_c0_c0_ijjj{
        font-size:36rpx;color:var(--benbeniconColor1);
    }}}
    ::v-deep .changePayPwdOldCode_fd1_3_ijjj{
        width:750rpx;
    }
</style>