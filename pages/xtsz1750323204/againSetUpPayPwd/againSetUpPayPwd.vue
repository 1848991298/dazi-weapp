<template>
    <page-body   >
        <view class="page" >
    <view class="flex benben-position-layout flex flex-wrap align-center againSetUpPayPwd_flex_0_ijjj"    :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
            <view   class='flex flex-wrap align-center justify-between flex-sub againSetUpPayPwd_fd0_0_ijjj'      >
            <view   class='flex flex-wrap align-center againSetUpPayPwd_fd0_0_c0_ijjj'   @tap.stop="handleJumpDiy" data-type="back" data-url="1"   >
        <text class='fu-iconfont2  againSetUpPayPwd_fd0_0_c0_c0_ijjj'    >&#xE794;</text>
</view>
    <view   class='flex flex-wrap align-stretch justify-center'      >
        </view>
    <view   class='flex flex-wrap align-center justify-end againSetUpPayPwd_fd0_0_c0_ijjj'      >
        </view>
</view>

        </view>
<view :style="{height: (88+StatusBarRpx)+'rpx'}"  ></view>

 <view class="flex flex-direction flex-wrap align-center benben-flex-layout"    >
            <view   class='flex flex-wrap align-center againSetUpPayPwd_fd1_0_ijjj'      >
        <text class='againSetUpPayPwd_fd1_0_c0_ijjj'  >1</text>
    <view   class='flex flex-wrap align-center againSetUpPayPwd_fd1_0_c1_ijjj'      >
        </view>
<text class='againSetUpPayPwd_fd1_0_c0_ijjj'  >2</text>
    <view   class='flex flex-wrap align-center againSetUpPayPwd_fd1_0_c3_ijjj'      >
        </view>
<text class='againSetUpPayPwd_fd1_0_c4_ijjj'  >3</text>
</view>
<text class='againSetUpPayPwd_fd1_1_ijjj'  >{{$t('设置支付密码')}}</text>
<text class='againSetUpPayPwd_fd1_2_ijjj'  >{{$t('请设置新支付密码')}}</text>
<benben-digital-password  :box-num='6' mode='password' class-text='flex flex align-center justify-center againSetUpPayPwd_fd1_3_ijjj'  @confirm="checkCodeFunc()"  v-model="newPassword" :init-open.sync="xianshi">
<template #default="{ content, active, index }">
<view :key="index" v-if="active" class="flex align-center justify-center active-digital-password againSetUpPayPwd_flex_password_active_fd1_3_ijjj" >
  {{ content }}
</view>
<view :key="index" v-else class="flex align-center justify-center againSetUpPayPwd_flex_password_noActive_fd1_3_ijjj" >
  {{ content }}
</view>
</template>
</benben-digital-password>
<text class='againSetUpPayPwd_fd1_4_ijjj'  >{{$t('支付密码为6位数字，用户提现、设置密保、添加银行卡等操作，可保障资金安全')}}</text>
</view>
        

    
    
        </view>
    </page-body>
</template>
<script>
    import {validate} from '@/common/utils/validate.js'
    
    export default {
        components:{},
        
        
        data(){
			return {/** newPassword【新密码】 **/ "newPassword":"","xianshi":false,"oldPassword":"","type":""};
		},
		computed:{
            
		},
		watch:{},
		onLoad(options){
            let {oldPassword,type}=options
if (oldPassword !== undefined) this.oldPassword = oldPassword
if (type !== undefined) this.type = type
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
            
            
                            //校验验证码
                 checkCodeFunc(){
                                if(this.oldPassword === this.newPassword){
                 this.$message.info(this.$t('旧密码与新密码不能一致'));
                 return false;
            }
    this.$urouter.navigateTo(`/pages/xtsz1750323204/confirmNewPayPwd/confirmNewPayPwd?type=${this.type}&newPwd=${this.newPassword}&oldPwd=${this.oldPassword}`);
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
            .againSetUpPayPwd_fd1_0_ijjj{
        margin:144rpx 0rpx 80rpx 0rpx;
        .againSetUpPayPwd_fd1_0_c1_ijjj{
        width:118rpx;height:4rpx;border-radius:0rpx 0rpx 0rpx 0rpx;background:var(--benbenbgColor3);
    }    .againSetUpPayPwd_fd1_0_c3_ijjj{
        width:118rpx;height:4rpx;border-radius:0rpx 0rpx 0rpx 0rpx;background:var(--benbenbgColor2);
    }    .againSetUpPayPwd_fd1_0_c4_ijjj{
        line-height:36rpx;font-size:32rpx;font-weight:500;color:var(--benbenFontColor1);border-radius:50rpx 50rpx 50rpx 50rpx;background:var(--benbenbgColor2);background-size:100% auto !important;padding:8rpx 16rpx 8rpx 16rpx;
    }}
    .againSetUpPayPwd_fd1_0_c0_ijjj{
        line-height:36rpx;font-size:32rpx;font-weight:500;color:var(--benbenFontColor3);border-radius:50rpx 50rpx 50rpx 50rpx;background:var(--benbenbgColor3);background-size:100% auto !important;padding:8rpx 16rpx 8rpx 16rpx;
    }
    .againSetUpPayPwd_fd1_1_ijjj{
        font-size:40rpx;font-weight:500;color:var(--benbenFontColor0);
    }
    .againSetUpPayPwd_fd1_2_ijjj{
        line-height:36rpx;font-size:24rpx;font-weight:400;color:var(--benbenFontColor0);margin:24rpx 0rpx 54rpx 0rpx;
    }
    .againSetUpPayPwd_flex_password_active_fd1_3_ijjj{
        width:96rpx;height:140rpx;margin:0rpx 10rpx 0rpx 10rpx;border-radius:8rpx;background:var(--benbenbgColor2);background-size:100% auto;color:var(--benbenFontColor0);border:1px solid #eee;
    }
    .againSetUpPayPwd_flex_password_noActive_fd1_3_ijjj{
        width:96rpx;height:140rpx;border-radius:8rpx;background:var(--benbenbgColor2);background-size:100% auto;margin:0rpx 10rpx 0rpx 10rpx;color:var(--benbenFontColor0);border:1px solid #eee;
    }
    .againSetUpPayPwd_fd1_4_ijjj{
        text-align:center;padding:32rpx 68rpx 0rpx 68rpx;font-size:24rpx;color:var(--benbenFontColor2);
    }
    .againSetUpPayPwd_flex_0_ijjj{
        width:750rpx;height:88rpx;overflow:hidden;z-index:10;top:0rpx;background:transparent;background-size:100% auto !important;
        .againSetUpPayPwd_fd0_0_ijjj{
        padding:0rpx 32rpx 0rpx 32rpx;
    }}
    .againSetUpPayPwd_fd0_0_c0_ijjj{
        width:120rpx;
        .againSetUpPayPwd_fd0_0_c0_c0_ijjj{
        font-size:36rpx;color:var(--benbeniconColor1);
    }}}
    ::v-deep .againSetUpPayPwd_fd1_3_ijjj{
        width:750rpx;
    }
</style>