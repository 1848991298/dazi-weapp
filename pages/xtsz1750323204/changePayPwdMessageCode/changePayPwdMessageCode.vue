<template>
    <page-body   >
        <view class="page" >
    <view class="flex benben-position-layout flex flex-wrap align-center changePayPwdMessageCode_flex_0_ijjj"    :style="{height:(88+StatusBarRpx)+'rpx',paddingTop:StatusBarRpx+'rpx', }">
            <view   class='flex flex-wrap align-center justify-between flex-sub changePayPwdMessageCode_fd0_0_ijjj'      >
            <view   class='flex flex-wrap align-center changePayPwdMessageCode_fd0_0_c0_ijjj'   @tap.stop="handleJumpDiy" data-type="back" data-url="1"   >
        <text class='fu-iconfont2  changePayPwdMessageCode_fd0_0_c0_c0_ijjj'    >&#xE794;</text>
</view>
    <view   class='flex flex-wrap align-stretch justify-center'      >
        <text class='changePayPwdMessageCode_fd0_0_c1_c0_ijjj'  >{{$t('修改支付密码')}}</text>
</view>
    <view   class='flex flex-wrap align-center justify-end changePayPwdMessageCode_fd0_0_c0_ijjj'      >
        </view>
</view>

        </view>
<view :style="{height: (88+StatusBarRpx)+'rpx'}"  ></view>

 <view class="flex flex-direction align-center benben-flex-layout changePayPwdMessageCode_flex_1_ijjj"    >
        <text class='changePayPwdMessageCode_fd1_0_ijjj'  >{{dataMessage.mobile}}</text>
<text class='changePayPwdMessageCode_fd1_1_ijjj'  >{{$t('我们要对您绑定的手机号进行验证：')}}</text>
<benben-digital-password  :box-num='6' mode='number' class-text="flex flex align-center justify-center changePayPwdMessageCode_fd1_2_ijjj"  v-model="code" :init-open.sync="xianshi">
<template #default="{ content, active, index }">
<view :key="index" v-if="active" class="flex align-center justify-center active-digital-password changePayPwdMessageCode_flex_password_active_fd1_2_ijjj" >
  {{ content }}
</view>
<view :key="index" v-else class="flex align-center justify-center changePayPwdMessageCode_flex_password_active_fd1_2_ijjj" >
  {{ content }}
</view>
</template>
</benben-digital-password>
    <view   class='flex flex-wrap align-center justify-center changePayPwdMessageCode_fd1_3_ijjj'      >
        <benben-send-verification-code key='1747727242807' ref="vCode1747727242807" class=' changePayPwdMessageCode_fd1_3_c0_ijjj'  :after-text="$t('后重新获取')" :before-text="$t('获取验证码')" type='3' :is-environment-verification='true'  :phone="dataMessage._mobile" ></benben-send-verification-code>
</view>
<button class='changePayPwdMessageCode_fd1_4_ijjj'  @tap.stop="checkCodeFunc()"  >{{$t('下一步')}}</button>
</view>
        

    
    
        </view>
    </page-body>
</template>
<script>
    import {validate} from '@/common/utils/validate.js'
    
    export default {
        components:{},
        
        
        data(){
			return {/** follow_count【关注的店铺数量】
*   is_pay_password【是否设置支付密码 1 已设置 0 未设置】
*   nickname【昵称】
*   certified【实名认证状态 -1 未进行认证 1 待审核 2 审核通过 3 已拒绝】
*   total_money【会员总金额】
*   browse_count【足迹数量】
*   collection_count【收藏数量】
*   _mobile【手机号不带*号】
*   score【积分余额】
*   total_consumption_money【总消费金额】
*   freeze_money【会员冻结金额】
*   user_money【会员余额】
*   gender【性别 1 男 2 女】
*   birthday【生日】
*   email【邮箱】
*   account【登录账号】
*   avatar【头像】
*   real_name【真实姓名】
*   mobile【手机号带*号】
*   userlevel_id【会员级别】
*   id【会员ID】
*   tags【标签】
*   hobby【爱好】
*   address_code【地址编码】
*   address【地址】
*   invite_code【邀请码】 **/ "dataMessage":{"invite_code":"","address":"","address_code":"","hobby":"","tags":"","id":0,"userlevel_id":0,"mobile":"","real_name":"","avatar":"","account":"","email":"","birthday":"","gender":"","create_time":"","user_money":"","freeze_money":"","total_consumption_money":"","score":"","_mobile":"","coupon":0,"collection_count":0,"browse_count":0,"total_money":0,"certified":0,"nickname":"","is_pay_password":0,"follow_count":0},"code":"","xianshi":true};
		},
		computed:{
            
		},
		watch:{},
		onLoad(options){
            this.getUserinfoFunc()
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
            
            
                            //个人中心-获取会员详细信息
                async getUserinfoFunc(){
                        //请求方法
    //数据验证
    
    
  let datadataMessage = await this.$api.get(global.apiUrls.post5c78c4772da97, {
    
  });
  
  if (datadataMessage.data.code != 1) {
    this.$message.info(datadataMessage.data.msg);
    return
  } 
  let infodataMessage = datadataMessage.data;
  this.dataMessage = infodataMessage.data
  
                },
                //校验验证码
                async checkCodeFunc(){
                                if(!validate(this.code,'require')){
                 this.$message.info(this.$t('请输入验证码'));
                 return false;
            }
            if(!validate(this.code,'captcha')){
                 this.$message.info(this.$t('请输入正确的验证码'));
                 return false;
            }
    //请求方法
    //数据验证
    
    
  let data5f6db4db8abcf = await this.$api.post(global.apiUrls.post5f6db4db8abcf, {
    mobile:this.dataMessage._mobile,code:this.code,type:'3'
  });
  
  if (data5f6db4db8abcf.data.code != 1) {
    this.$message.info(data5f6db4db8abcf.data.msg);
    return
  } 
  let info5f6db4db8abcf = data5f6db4db8abcf.data;
  
  
    this.$urouter.redirectTo(`/pages/xtsz1750323204/againSetUpPayPwd/againSetUpPayPwd?type=2`);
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
            .changePayPwdMessageCode_flex_1_ijjj{
        padding:103rpx 0rpx 0rpx 0rpx;
        .changePayPwdMessageCode_fd1_0_ijjj{
        margin:114rpx 0rpx 24rpx 0rpx;line-height:58rpx;font-size:58rpx;font-weight:700;color:var(--benbenFontColor0);
    }    .changePayPwdMessageCode_fd1_1_ijjj{
        font-size:30rpx;font-weight:500;color:var(--benbenFontColor1);margin:0rpx 0rpx 88rpx 0rpx;
    }    .changePayPwdMessageCode_fd1_3_ijjj{
        background:var(--benbenbtnColor2);width:342rpx;height:64rpx;border-radius:32rpx;margin:48rpx 0rpx 0rpx 0rpx;
        .changePayPwdMessageCode_fd1_3_c0_ijjj{
        font-size:24rpx;font-weight:500;color:rgba(255, 255, 255, 1);text-align:center;width:342rpx;line-height:64rpx;
    }}    .changePayPwdMessageCode_fd1_4_ijjj{
        border-radius:44rpx 44rpx 44rpx 44rpx;font-size:32rpx;background:#9269FC;color:var(--benbenFontColor3);margin:307rpx 32rpx 0rpx 32rpx;height:88rpx;line-height:88rpx;width:686rpx;
    }}
    .changePayPwdMessageCode_flex_password_active_fd1_2_ijjj{
        width:96rpx;height:140rpx;background:var(--benbenbgColor2);border-radius:8rpx;margin:0rpx 10rpx 0rpx 10rpx;font-weight:700;font-size:50rpx;color:var(--benbenFontColor0);border:1px solid #eee;
    }
    .changePayPwdMessageCode_flex_0_ijjj{
        width:750rpx;height:88rpx;overflow:hidden;z-index:10;top:0rpx;background:transparent;background-size:100% auto !important;
        .changePayPwdMessageCode_fd0_0_ijjj{
        padding:0rpx 32rpx 0rpx 32rpx;
        .changePayPwdMessageCode_fd0_0_c1_c0_ijjj{
        font-size:36rpx;font-weight:500;color:var(--benbenFontColor0);line-height:88rpx;
    }}}
    .changePayPwdMessageCode_fd0_0_c0_ijjj{
        width:120rpx;
        .changePayPwdMessageCode_fd0_0_c0_c0_ijjj{
        font-size:36rpx;color:var(--benbeniconColor1);
    }}}
    ::v-deep .changePayPwdMessageCode_fd1_2_ijjj{
        width:750rpx;
    }
</style>