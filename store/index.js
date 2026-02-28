import Vue from 'vue';
import Vuex from 'vuex';
import { http } from '@/common/api/index';
import * as utils from '@/common/utils/utils';
import { message } from '@/common/utils/index.js';
import io from '@hyoga/uni-socket.io';
Vue.use(Vuex);
import {
  tabbarConfig,
  themeColorConfig,
  ACCEPT_PLATFORM,
  LOCALE,
  LANGUAGES,
  cartNumIndex,
  benbenStorage,
  DIY_TABBAR,
  cartNumEdit,
  TAB_BAR_MESSAGE,
} from '@/common/config.js';
import onlineStore from './onlineStore.js';
const store = new Vuex.Store({
  state: {
    userInfo: {}, // 用户信息
    appRubbishCacheSize: '0B', // 缓存大小
    appSearchHistory: [], // 搜索历史
    appVersion: '', // app版本号
    token: '', // 用户token
    shareCode: null, // 邀请人邀请码
    locale: LOCALE, // 语言类型
    appLangUages: LANGUAGES,
    themeColor: '#FA2033', // 主题色
    themeBgColor: 'linear-gradient(126deg, #FA2033 0%, #FF6530 100%);',
    location: {},
    phone: '', //用户登录时多页面共享手机号信息
    partner_id: 0, // 店铺id
    shopInfo: {}, //店铺信息
    cartNum: 0, //购物车角标数量
    themeType: 0, //主题色类型
    appSystemIdentification: ACCEPT_PLATFORM, //系统标识
    appTabBarType: 0,
    networkType: 'unknown',
    areaData: [],
    tabBarMessage: TAB_BAR_MESSAGE,
    SystemInfo: {
      StatusBar: 0,
      CustomBar: 0,
      bottomSafeArea: 0,
    },
    WSURL: null,
    socket: null,
    messageList: [], // 单聊消息
    messageListGroup: [], // 群聊消息
    myFriendsList: [], // 通讯录
    newFriendsNum: [], // 新的朋友消息数量
    sessionUserList: [], // 首页会话列表
    groupMembersList: [], // 当前群的成员
    bookMessageNum: {
      group: 0,
      friend: 0
    },
    groupNick: {},
    clientid: '',
    messageObj: {},
    messageStop: {},
    onSayList: [],
    noLookList: [],
    messagePath: true,
    fontSizeConfig: '1', // 0 小  1  标准  2  大
    is_update_check: false,
    ...onlineStore?.state
  },
  mutations: {
    SET_USER_STOP(state, val) {
      state.messageStop = val
    },
    // 断开链接
    cutSocket(state) {
      if (state.socket) {
        state.socket.disconnect()
        state.socket = null
      }
    },
    cutLogin(state) {
      state.socket.emit('loginout')
    },
    getClientid(state, data) {
      console.log('获取clientid', data);
      state.clientid = data
    },
    // ws信息
    updateWS(state, data) {
      let flags = true
      state.WSURL = data
      uni.setStorageSync('wsInfo', data)
      // 重新链接登录
      state.socket = io(data.socket_url, {
        transports: ['websocket'],
        // timeout: 5000,
      });
      state.socket.on('connect', function() {
        if (!flags) return
        state.socket.emit('conn', {
          uid: data.uid,
          userSig: data.userSig,
          push_client_id: state.clientid
        })
      })
      state.socket.on('reconnect', async function() {
        // 自动重联
        let {
          uid,
          api_token
        } = state.WSURL
        http.post(global.apiUrls.connectAgain, {
          from: uid,
          api_token
        }).then(res => {
          console.log(res)
          if (res.data.code == 1) {
            state.socket.emit('conn', {
              uid: res.data.data.uid,
              userSig: res.data.data.userSig,
              push_client_id: state.clientid
            })

          } else {
            // 强制退出
            state.userInfo = null;
            state.cartList = [];
            global.userInfo = null;
            global.token = null;
            state.verifyAgain = false; // 用户退出时二次验证为false，感觉没必要
            state.phone = '';
            state.WSURL = null
            uni.removeStorageSync('USER_INFO');
          }
        }).catch((err) => {
          console.log(err)
          state.userInfo = null;
          state.cartList = [];
          global.userInfo = null;
          global.token = null;
          state.verifyAgain = false; // 用户退出时二次验证为false，感觉没必要
          state.phone = '';
          state.WSURL = null
          uni.removeStorageSync('USER_INFO');
        })

      })
      state.socket.on('disconnect', function() {
        // 断线
        flags = false
      })
      // 监听登录状态
      state.socket.on('conn', function(data) {
        flags = true
        if (data[0] === 'ok') {
          console.log('登录成功：store登录')
        } else {
          console.log('登录失败：store登录')
        }
      })
      // 接收消息
      state.socket.on('broadcastingListen', (dataK) => {
        console.log(dataK)
        // console.log(data[0])
        dataK.map(i => {
          let data = [i]
          let copyData = JSON.parse(JSON.stringify(data[0]))
          let {
            from,
            to,
            session_content,
            type,
            msgid,
            payload
          } = data[0]
          console.log("更新socket", data[0], type)
          if (type === 100) {
            // 群内消息通知
            if (payload.operationType === 1) {
              // 用户同意进入群聊，本地添加群聊会话
              console.log('用户同意进入群聊')
              data[0].type = -204 // 此状态标识 成员进入群聊 的群内展示消息标识
              data[0].from = state.WSURL.uid // 统一我的消息
              data[0].payload.text = state.WSURL.uid === copyData.from ?
                '你加入了群聊' :
                `${data[0].payload.formUserInfo.nickname}加入了群聊`
              // let obj = {
              // 	groupId: data[0].group_id,
              // 	list: [data[0]],
              // 	next_msgid: 'reset'
              // }
              // let arrL = state.messageListGroup
              // let filterArrs = arrL.filter(i => {
              // 	return i.groupId == obj.groupId
              // })
              // if (filterArrs.length > 0) {
              // 	// 已有该聊天对象，仅更新信息
              // 	arrL.map(i => {
              // 		if (i.groupId == obj.groupId) {
              // 			i.list.push(...obj.list)
              // 		}
              // 	})
              // } else {
              // 	// 创建该聊天对象
              // 	arrL.push(obj)
              // }
              // state.messageListGroup = arrL
              //
              let arr = state.sessionUserList
              let real = arr.filter(i => {
                return i.group_id == data[0].group_id
              })
              if (real.length > 0) {
                // 处理 如果之前被T，会话列表没删除。重新进群，会出现无法发言情况
                arr.map(i => {
                  if (i.group_id == data[0].group_id) {
                    i.isDel = false
                  }
                })
              }
              state.sessionUserList = arr
              return
            }
            if (payload.operationType === 2) {
              // 成员退出群聊
              console.log('成员退出群聊')
              data[0].type = -202 // 此状态标识 成员退出群聊 的群内展示消息标识
              data[0].from = state.WSURL.uid // 统一我的消息
              data[0].payload.text = state.WSURL.uid === copyData.from ?
                '你退出了群聊' :
                `${data[0].payload.formUserInfo.nickname}退出了群聊`
              let obj = {
                groupId: data[0].group_id,
                list: [data[0]],
                next_msgid: 'reset'
              }
              let arr = state.messageListGroup
              let filterArr = arr.filter(i => {
                return i.groupId == obj.groupId
              })
              if (filterArr.length > 0) {
                // 已有该聊天对象，仅更新信息
                arr.map(i => {
                  if (i.groupId == obj.groupId) {
                    i.list.push(...obj.list)
                  }
                })
              } else {
                // 创建该聊天对象
                arr.push(obj)
              }
              state.messageListGroup = arr
              return
            }
            if (payload.operationType === 3) {
              // 成员被移除群聊
              console.log('成员被移除群聊')
              data[0].type = -201 // 此状态标识 成员被移除群聊 的群内展示消息标识
              data[0].from = state.WSURL.uid // 统一我的消息
              let tName = data[0].payload.memberList.map(i => i.nickname)
                .toString()
              data[0].payload.text = state.WSURL.uid === copyData.from ?
                '你被移除群聊' :
                `${tName}被移除群聊`
              let obj = {
                groupId: data[0].group_id,
                list: [data[0]],
                next_msgid: 'reset'
              }
              let arr = state.messageListGroup
              let filterArr = arr.filter(i => {
                return i.groupId == obj.groupId
              })
              if (filterArr.length > 0) {
                // 已有该聊天对象，仅更新信息
                arr.map(i => {
                  if (i.groupId == obj.groupId) {
                    i.list.push(...obj.list)
                  }
                })
              } else {
                // 创建该聊天对象
                arr.push(obj)
              }
              state.messageListGroup = arr
              return
            }
            if (payload.operationType === 4) {
              // 成员被设为管理
              console.log('成员被设为管理')
              let obj = {
                groupId: data[0].group_id,
                list: [],
                next_msgid: 'reset'
              }
              data[0].payload.memberList.map(i => {
                let aL = JSON.parse(JSON.stringify(data[0]))
                aL.type = -205 // 此状态标识 成员被设为管理 的群内展示消息标识
                aL.from = state.WSURL.uid // 统一我的消息
                aL.payload.text = state.WSURL.uid == copyData.from ?
                  '你成为管理员' :
                  `${i.nickname}成为管理员`
                obj.list.push(aL)
              })
              console.log(obj)
              let arr = state.messageListGroup
              let filterArr = arr.filter(i => {
                return i.groupId == obj.groupId
              })
              if (filterArr.length > 0) {
                // 已有该聊天对象，仅更新信息
                arr.map(i => {
                  if (i.groupId == obj.groupId) {
                    i.list.push(...obj.list)
                  }
                })
              } else {
                // 创建该聊天对象
                arr.push(obj)
              }
              state.messageListGroup = arr
              return
            }
            if (payload.operationType === 5) {
              // 成员被撤销管理
              console.log('成员被撤销管理')
              data[0].type = -201 // 此状态标识 成员被移除群聊 的群内展示消息标识
              data[0].from = state.WSURL.uid // 统一我的消息
              data[0].payload.text = copyData.payload.userIDList.indexOf(state
                  .WSURL.uid) !==
                -1 ? '你被取消管理员身份' :
                `${data[0].payload.memberList[0].nickname}被取消管理员身份`
              let obj = {
                groupId: data[0].group_id,
                list: [data[0]],
                next_msgid: 'reset'
              }
              let arr = state.messageListGroup
              let filterArr = arr.filter(i => {
                return i.groupId == obj.groupId
              })
              if (filterArr.length > 0) {
                // 已有该聊天对象，仅更新信息
                arr.map(i => {
                  if (i.groupId == obj.groupId) {
                    i.list.push(...obj.list)
                  }
                })
              } else {
                // 创建该聊天对象
                arr.push(obj)
              }
              state.messageListGroup = arr
              let sessionList = state.sessionUserList
              console.log(sessionList)
              return
            }
            if (payload.operationType === 6) {
              // 群组资料变更
              console.log('群组资料变更')
              let arrCopy = JSON.parse(JSON.stringify(state.sessionUserList))
              let sArr = JSON.parse(JSON.stringify(state.sessionUserList))
              // 更新本地群会话信息
              sArr.map(i => {
                if (i.group_id == data[0].group_id) {
                  i.groupInfo.name = data[0].payload.groupProfile.name
                  i.groupInfo.thumb = data[0].payload.groupProfile
                    .thumb
                  i.groupInfo.intro = data[0].payload.groupProfile
                    .intro
                }
              })
              // 更新本地群消息通知
              let filters = sArr.filter(i => {
                return i.group_id == data[0].group_id
              })
              let obj = {
                groupId: data[0].group_id,
                list: [],
                next_msgid: 'reset'
              }
              if (filters && filters.length > 0) {
                arrCopy.map(i => {
                  if (i.group_id == filters[0].group_id) {
                    console.log(i)
                    console.log(filters)
                    console.log(i.groupInfo)
                    console.log(filters[0].groupInfo)
                    if (i.groupInfo.name != filters[0].groupInfo
                      .name) {
                      // 群名称修改
                      let changeName = JSON.parse(JSON.stringify(
                        data[0]))
                      changeName.type = -
                        207 // 此状态标识 群名称被修改 的群内展示消息标识
                      changeName.from = state.WSURL.uid // 统一我的消息
                      changeName.payload.text = '群名称已修改为：' +
                        filters[0]
                        .groupInfo.name
                      console.log(changeName)
                      obj.list.push(changeName)

                    }
                    if (i.groupInfo.intro != filters[0].groupInfo
                      .intro) {
                      // 群公告修改
                      let changeName = JSON.parse(JSON.stringify(
                        data[0]))
                      changeName.type = -
                        208 // 此状态标识 群公告被修改 的群内展示消息标识
                      changeName.from = state.WSURL.uid // 统一我的消息
                      let upname = data[0].payload.formUserInfo
                        .uid == state
                        .WSURL.uid ? '你' : data[0].payload
                        .formUserInfo
                        .nickname
                      changeName.payload.text = `${upname}更新了群公告`
                      obj.list.push(changeName)
                    }

                  }
                })
                console.log(obj)
                let arr = state.messageListGroup
                let filterArr = arr.filter(i => {
                  return i.groupId == obj.groupId
                })
                if (filterArr.length > 0) {
                  // 已有该聊天对象，仅更新信息
                  arr.map(i => {
                    if (i.groupId == obj.groupId) {
                      i.list.push(...obj.list)
                    }
                  })
                } else {
                  // 创建该聊天对象
                  arr.push(obj)
                }
                state.messageListGroup = arr
              }
              state.sessionUserList = sArr
              return
            }
            if (payload.operationType === 7) {
              // 群成员修改了自己的群备注
              console.log('群成员修改了自己的群备注')
              let nArrs = state.groupNick
              if (nArrs.groupId == data[0].group_id) {
                console.log(nArrs.nickList)
                let nHas = nArrs.nickList.filter(i => {
                  return i.uid == data[0].payload.formUserInfo.uid
                })
                if (nHas && nHas.length > 0) {
                  nArrs.nickList.map(i => {
                    if (i.uid == data[0].payload.formUserInfo.uid) {
                      i.nickname = data[0].payload.formUserInfo
                        .remark
                    }
                  })
                } else {
                  let objsa = {
                    group_id: data[0].group_id,
                    nickname: data[0].payload.formUserInfo.remark,
                    uid: data[0].payload.formUserInfo.uid
                  }
                  nArrs.nickList.push(objsa)
                }
                state.groupNick = nArrs
              }
              let mArr = state.messageListGroup
              let k = mArr.find((val, index, mArr) => {
                return val.groupId == data[0].group_id
              })
              if (k) {
                k.list.map(i => {
                  if (i.from_user.uid == data[0].payload.formUserInfo
                    .uid) {
                    i.from_user.nickname = data[0].payload
                      .formUserInfo.remark
                  }
                })
                mArr.map(i => {
                  if (i.groupId == k.groupId) {
                    i = k
                  }
                })
                state.messageListGroup = mArr
              }
            }
            if (payload.operationType === 8) {
              // 群红包被领取
              console.log('群红包被领取')
              data[0].type = -200 // 此状态标识红包被领取的群内展示消息标识
              data[0].from = state.WSURL.uid // 统一我的消息
              data[0].payload.text = state.WSURL.uid == copyData.payload
                .formUserInfo.uid ?
                '我领取了红包' :
                `${data[0].payload.formUserInfo.nickname}领取了红包`
              let isOver = JSON.parse(data[0].payload.handleMessage) // 红包是否领取完
              console.log(isOver)
              let obj = {
                groupId: data[0].group_id,
                list: [data[0]],
                next_msgid: 'reset'
              }
              let arr = state.messageListGroup
              if (isOver.is_complete == 1) {
                // 红包领取完毕
                arr.map(i => {
                  console.log(i)
                  if (i.groupId == data[0].group_id) {
                    i.list.map(k => {
                      if (k.msgid == data[0].payload
                        .msgid) {
                        k.payload.status = 1
                      }
                    })
                  }
                })
              }
              let filterArr = arr.filter(i => {
                return i.groupId == obj.groupId
              })
              if (filterArr.length > 0) {
                // 已有该聊天对象，仅更新信息
                arr.map(i => {
                  if (i.groupId == obj.groupId) {
                    i.list.push(...obj.list)
                  }
                })
              } else {
                // 创建该聊天对象
                arr.push(obj)
              }
              state.messageListGroup = arr
              return
            }
            if (payload.operationType === 9) {
              // 群红包被撤销
              console.log('群红包被撤销')
              return
            }
            if (payload.operationType === 10) {
              // 群消息被撤回
              console.log('群消息被撤回')
              let arr = state.messageListGroup
              console.log(arr)
              arr.map(item => {
                if (item.groupId == data[0].group_id) {
                  item.list.map(i => {
                    if (i.msgid == payload.msgid) {
                      i.type = 1
                      i.payload.text = payload.userIDList[
                          0] == state
                        .WSURL.uid ?
                        '已撤回' : '对方撤回了一条消息'
                    }
                  })
                }
              })
              state.messageListGroup = arr
              // 更新会话列表信息
              let arrList = state.sessionUserList
              console.log(arrList)
              arrList.map(i => {
                if (i.session_id == data[0].to_session_id) {
                  i.content = '[撤回了一条消息]' // 最新消息同步
                }
              })
              return
            }
            if (payload.operationType === 12) {
              console.log('全员禁言');
              let listIn = state.onSayList
              listIn.push(i.group_id)
              state.onSayList = listIn
            }
            if (payload.operationType === 13) {
              console.log('全员解除禁言');
              let listIn = state.onSayList
              let real = listIn.filter(u => {
                return u != i.group_id
              })
              state.onSayList = real
            }
            if (payload.operationType === 14) {
              console.log('全员查看成员');
              let list = state.noLookList
              let real = list.filter(u => {
                return u != i.group_id
              })
              state.noLookList = real
            }
            if (payload.operationType === 15) {
              console.log('全员不可以查看成员');
              let list = state.noLookList
              list.push(i.group_id)
              state.noLookList = list
            }
            if (payload.operationType == 16) {
              if (data[0].session_type == 3) {
                if (data[0].group_id) {
                  // 群聊
                  let arr = state.messageListGroup
                  console.log(arr);
                  arr.map(i => {
                    if (i.groupId == data[0].group_id) {
                      i.list.map(k => {
                        if (k.msgid == payload.msgid) {
                          k.payload.text = JSON.parse(
                            payload
                            .handleMessage).text
                        }
                      })
                    }
                  })
                  state.messageListGroup = arr
                  // 更新会话列表信息
                  // let arrList = state.sessionUserList
                  // arrList.map(i => {
                  // 	if (i.group_id == data[0].group_id) {
                  // 		i.content = JSON.parse(payload
                  // 				.handleMessage)
                  // 			.text // 最新消息同步
                  // 	}
                  // })
                  return
                }
              }
            }
          }
          if (type === 101) {
            // 群系统通知
            if (payload.operationType === 1) {
              // 用户申请加群
              console.log('用户申请加群')
              return
            }
            if (payload.operationType === 2) {
              // 用户申请加群被同意
              console.log('用户申请加群被同意')
              let objs = {
                content: '',
                noread: 0,
                remark: '',
                group_id: data[0].payload.groupProfile.id,
                groupInfo: {
                  ...data[0].payload.groupProfile
                },
                from: '',
                update_time: data[0].time,
                type: 2,
                userInfo: null,
                to: '',
                session_id: `GRP-${data[0].payload.groupProfile.id}`,
                is_top: 0
              }
              console.log(objs)
              let arr = state.sessionUserList
              let real = arr.filter(i => {
                return i.group_id == objs.group_id
              })
              if (real.length <= 0) {
                arr.push(objs)
                state.sessionUserList = arr
              } else {
                // 处理 如果之前被T，会话列表没删除。重新进群，会出现无法发言情况
                arr.map(i => {
                  if (i.group_id == objs.group_id) {
                    i.isDel = false
                  }
                })
                state.sessionUserList = arr
              }
              return
            }
            if (payload.operationType === 3) {
              // 用户申请加群被拒绝
              console.log('用户申请加群被拒绝')
              return
            }
            if (payload.operationType === 4) {
              // 您被提出群
              console.log('您被提出群')
              data[0].type = -201 // 此状态标识 成员被移除群聊 的群内展示消息标识
              data[0].from = state.WSURL.uid // 统一我的消息
              data[0].payload.text = state.WSURL.uid == copyData.from ?
                '你被移除群聊' : `你被移除群聊`
              console.log(data[0])
              console.log(copyData)
              let obj = {
                groupId: copyData.payload.groupProfile.id,
                list: [data[0]]
              }
              console.log(obj)
              let arr = state.messageListGroup
              console.log(arr)
              let filterArr = arr.filter(i => {
                return i.groupId == obj.groupId
              })
              console.log(filterArr)
              if (filterArr.length > 0) {
                // 已有该聊天对象，仅更新信息
                arr.map(i => {
                  if (i.groupId == obj.groupId) {
                    i.list.push(...obj.list)
                  }
                })
              } else {
                // 创建该聊天对象
                arr.push(obj)
              }
              state.messageListGroup = arr
              // 更新群聊会话
              let userArr = state.sessionUserList
              userArr.map(i => {
                if (i.session_id ===
                  `GRP-${copyData.payload.groupProfile.id}`) {
                  i.isDel = true
                }
              })
              state.sessionUserList = userArr
              return
            }
            if (payload.operationType === 5) {
              // 您的群被解散
              console.log('您的群被解散')
              let arr = state.sessionUserList
              // let real = arr.filter(i => {
              // 	return i.group_id != data
              // })
              // state.sessionUserList = real
              arr.map(i => {
                if (i.group_id == data[0].payload.groupProfile.id) {
                  i.isDel = true
                }
              })
              state.sessionUserList = arr
              return
            }
            if (payload.operationType === 6) {
              // 被邀请加入群聊
              console.log('加入了创建的群聊')
              if (data[0].payload.form_user_info.uid == state.WSURL.uid) return
              let obj = {
                groupInfo: {
                  id: data[0].payload.groupProfile.id,
                  intro: data[0].payload.groupProfile.intro,
                  is_verify: data[0].payload.groupProfile.is_verify,
                  leader_chat_id: data[0].payload.groupProfile
                    .leader_chat_id,
                  name: data[0].payload.groupProfile.name,
                  thumb: data[0].payload.groupProfile.thumb
                },
                is_top: 0,
                content: '',
                noread: 0,
                session_id: `GRP-${data[0].payload.groupProfile.id}`,
                group_id: data[0].payload.groupProfile.id
              };
              let arr = state.sessionUserList
              arr.push(obj)
              state.sessionUserList = arr
              return
            }
            if (payload.operationType === 7) {
              // 被邀请加入群聊
              console.log('被邀请加入群聊')
              let obj = {
                groupInfo: {
                  id: data[0].payload.groupProfile.id,
                  intro: data[0].payload.groupProfile.intro,
                  is_verify: data[0].payload.groupProfile.is_verify,
                  leader_chat_id: data[0].payload.groupProfile
                    .leader_chat_id,
                  name: data[0].payload.groupProfile.name,
                  thumb: data[0].payload.groupProfile.thumb
                },
                is_top: 0,
                content: '',
                noread: 0,
                session_id: `GRP-${data[0].payload.groupProfile.id}`,
                group_id: data[0].payload.groupProfile.id
              };
              let arr = state.sessionUserList
              let real = arr.filter(i => {
                return i.group_id == data[0].payload.groupProfile.id
              })
              if (real.length <= 0) {
                arr.push(obj)
              }
              state.sessionUserList = arr
              return
            }
            if (payload.operationType === 8) {
              // 您退群了
              console.log('您退群了')
              let arr = state.sessionUserList
              arr.map(i => {
                if (i.group_id == data[0].payload.groupProfile.id) {
                  i.isDel = true
                }
              })
              state.sessionUserList = arr
              return
            }
            if (payload.operationType === 9) {
              // 设置群管理
              console.log('设置群管理')
              return
            }
            if (payload.operationType === 10) {
              // 取消群管理
              console.log('取消群管理')
              return
            }
          }
          if (type == 102) {
            // 系统通知
            if (payload.operationType === 1) {
              // 收到的好友申请消息
              console.log('收到的好友申请消息')
              let arr = state.bookMessageNum
              arr.friend = arr.friend + 1
              state.bookMessageNum = arr
              uni.showToast({
                position: 'top',
                title: `${data[0].payload.formUserInfo.nickname}申请加您好友`,
                icon: 'none'
              })
              let ns = arr.friend + arr.group
              // uni.setTabBarBadge({
              //   index: 1,
              //   text: ns.toString()
              // })
              const innerAudioContext = uni.createInnerAudioContext();
              innerAudioContext.autoplay = true;
              innerAudioContext.src = MP3;
              innerAudioContext.onPlay(() => {
                console.log('开始播放');
              });
              innerAudioContext.play();
              return
            }
            if (payload.operationType === 3) {
              // 对方同意好友申请
              // 更新本地好友通讯录
              let reg = /^[A-Z]+$/
              console.log(state.myFriendsList)
              let arr = state.myFriendsList
              let obj = {
                avatar: data[0].payload.formUserInfo.avatar,
                nickname: data[0].payload.formUserInfo.nickname,
                remark: data[0].payload.formUserInfo.remark,
                uid: data[0].payload.formUserInfo.uid,
                pinyin: reg.test(data[0].payload.formUserInfo.pinyin) ?
                  data[0].payload.formUserInfo.pinyin : '#'
              }
              // pySegSort([data[0].payload.formUserInfo.nickname])
              arr.push(obj)
              state.myFriendsList = arr
              // 更新本地会话
              let uArr = state.sessionUserList
              let uArrReal = uArr.filter(i => {
                return i.to == data[0].payload.formUserInfo.uid
              })
              if (uArrReal.length <= 0) {
                let localSobj = {
                  content: data[0].session_content,
                  to: data[0].payload.formUserInfo.uid,
                  from: data[0].payload.userIDList[0],
                  groupInfo: null,
                  group_id: 0,
                  is_top: 0,
                  userInfo: data[0].payload.formUserInfo,
                  session_id: `C2C-${data[0].payload.formUserInfo.uid}`,
                  type: 1,
                  update_time: data[0].time,
                  noread: 0,
                  remark: data[0].payload.formUserInfo.remark
                }
                uArr.push(localSobj)
              }
            }
            if (payload.operationType === 7) {
              console.log('对方收款')
              let arr = state.messageList
              // 拿到另一个人的id
              let idArr = payload.userIDList.filter(i => {
                return i != state.WSURL.uid
              })
              let real = arr.filter(i => {
                return i.to == idArr[0]
              })
              console.log(real)
              if (real && real.length > 0) {

                arr.map(i => {
                  if (i.to == idArr[0]) {
                    i.list.map(k => {
                      if (k.msgid == payload.msgid) {
                        k.payload.status = 1
                      }
                    })
                  }
                })
                state.messageList = arr
              }
            }
            if (payload.operationType === 4) {
              // 撤回消息
              if (data[0].session_type == 1) {
                // 单聊
                let arr = state.messageList
                console.log(arr)
                arr.map(item => {
                  if (item.to === from) {
                    item.list.map(i => {
                      if (i.msgid == payload.msgid) {
                        i.type = 1
                        i.payload.text = '对方撤回了一条消息'
                      }
                    })
                  }
                })
                state.messageList = arr
                // 更新会话列表信息
                let arrList = state.sessionUserList
                arrList.map(i => {
                  if (i.to == from) {
                    i.content = '[撤回了一条消息]' // 最新消息同步
                  }
                })
                return
              }
            }
            // 变更消息
            if (payload.operationType == 9) {
              if (data[0].session_type == 3) {
                // 单聊
                let arr = state.messageList
                console.log(arr)
                arr.map(item => {
                  if (item.to === payload.formUserInfo.uid) {
                    item.list.map(i => {
                      if (i.msgid == payload.msgid) {
                        i.type = 1
                        i.payload.text = JSON.parse(
                            payload.handleMessage)
                          .text
                      }
                    })
                  }
                })
                state.messageList = arr
                // 更新会话列表信息
                // let arrList = state.sessionUserList
                // arrList.map(i => {
                // 	if (i.to == data[0].chat_from_id) {
                // 		i.content = JSON.parse(payload.handleMessage)
                // 			.text // 最新消息同步
                // 	}
                // })
                return
              }
            }
          }
          if (from != state.WSURL.uid) {
            // 接收到其他人的消息
            let a = uni.getStorageSync('msgNum') - 0 + 1
            uni.setStorageSync('msgNum', a)
            uni.setTabBarBadge({
              index: 2,
              text: a.toString()
            });
            if (type === 1) {
              // 文本消息
              if (data[0].session_type == 1) {
                // 更新会话列表信息
                let arrList = state.sessionUserList
                let arrListFil = arrList.filter(i => {
                  return i.to == data[0].from
                })

                // 收到好友信息，两种情况：
                // 1.本地有该好友的会话列表，插入信息即可。
                // 2.本地没有该好友会话列表，仅push该好友的会话，不更新消息记录，因为这时候更新的消息记录没有next_msgId,无法在聊天框中上拉加载更多
                if (arrListFil.length <= 0) {
                  // 本地没有该好友会话
                  // 创建本地聊天会话

                  let localSobj = {
                    content: data[0].session_content,
                    to: data[0].from,
                    from: data[0].to,
                    groupInfo: null,
                    group_id: 0,
                    is_top: 0,
                    userInfo: data[0].from_user,
                    session_id: data[0].to_session_id,
                    type: 1,
                    update_time: data[0].time,
                    noread: 0,
                    remark: ''
                  }
                  arrList.push(localSobj)
                } else {
                  // 单聊消息 更新记录
                  data[0].isCheck = false
                  try {
                    let newTxt = JSON.parse(data[0].payload.text)
                    if (typeof(newTxt) == 'object') {
                      data[0].payload = {
                        is_card: 1,
                        card_info: newTxt,
                        text: data[0].payload.text
                      }
                    }
                  } catch (e) {}
                  let obj = {
                    to: from,
                    list: [data[0]],
                    next_msgid: 'reset'
                  }
                  let arr = state.messageList
                  let filterArr = arr.filter(i => {
                    return i.to === obj.to
                  })
                  if (filterArr.length > 0) {
                    // 已有该聊天对象，仅更新信息
                    arr.map(i => {
                      if (i.to === obj.to) {
                        i.list.push(...obj.list)
                      }
                    })
                  } else {
                    // 创建该聊天对象
                    arr.push(obj)
                  }
                  state.messageList = arr
                }
                arrList.map(i => {
                  if (i.to == from) {
                    i.noread = Number(i.noread) + 1 // 未读消息+1
                    i.content = data[0].session_content // 最新消息同步
                    i.update_time = data[0].time
                  }
                })
                // 收到消息，提升当前消息的权重（在置顶消息后）
                let maxQuan = 0
                let nowSessionIndex = 0
                let nowSessionObj = null // 当前会话对象
                let topObj = [] // 置顶的数据
                let notTopObj = [] // 非置顶的数据
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    // 收集置顶的消息
                    maxQuan = index
                  }
                  if (i.to == from) {
                    // 收集当前消息的索引位置
                    nowSessionIndex = index
                    nowSessionObj = i
                  }
                })
                // 删除会话的旧位置
                arrList.splice(nowSessionIndex, 1)
                // 更新索引位置
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    topObj.push(i)
                  } else {
                    notTopObj.push(i)
                  }
                })
                notTopObj.unshift(nowSessionObj)
                arrList = [...topObj, ...notTopObj] // 组合
                state.sessionUserList = arrList
                // 免打扰
                console.log(state.messageStop.chat_from_id);
                if (state.messageStop.chat_from_id.indexOf(String(data[0]
                    .from_user.id)) == -1) {
                  const innerAudioContext = uni.createInnerAudioContext();
                  innerAudioContext.autoplay = true;
                  innerAudioContext.src = MP3;
                  innerAudioContext.onPlay(() => {
                    console.log('开始播放');
                  });
                  innerAudioContext.play();
                }
                return
              } else {
                let arrList = state.sessionUserList
                let arrListFil = arrList.filter(i => {
                  return i.group_id == data[0].group_id
                })
                console.log('会话列表', data[0]);
                // 收到群信息，两种情况：
                // 1.本地有该群的会话列表，插入信息即可。
                // 2.本地没有该群会话列表，仅push该群的会话，不更新消息记录，因为这时候更新的消息记录没有next_msgId,无法在聊天框中上拉加载更多
                if (arrListFil.length <= 0) {
                  // 本地没有该群会话
                  // 创建本地聊天会话
                  let localSobj = {
                    at_user_list: data[0].at_user_list,
                    content: data[0].session_content,
                    from: data[0].from,
                    groupInfo: {
                      ...data[0].group
                    },
                    group_id: data[0].group_id,
                    is_top: 0,
                    userInfo: null,
                    session_id: data[0].to_session_id,
                    type: 2,
                    update_time: data[0].time,
                    noread: 0,
                    remark: ''
                  }
                  arrList.push(localSobj)
                } else {
                  data[0].isCheck = false
                  console.log(data[0]);
                  // 群聊消息
                  let obj = {
                    groupId: data[0].group_id,
                    list: [data[0]],
                    next_msgid: 'reset'
                  }
                  let arr = state.messageListGroup
                  let filterArr = arr.filter(i => {
                    return i.groupId === obj.groupId
                  })
                  if (filterArr.length > 0) {
                    // 已有该聊天对象，仅更新信息
                    arr.map(i => {
                      if (i.groupId === obj.groupId) {
                        i.list.push(...obj.list)
                      }
                    })
                  } else {
                    // 创建该聊天对象
                    arr.push(obj)
                  }
                  // 同步修改群成员备注
                  let uArr = state.groupNick
                  if (uArr.groupId == data[0].group_id) {
                    console.log(uArr)
                    // 只同步修改当前聊天群的 群成员备注
                    let arrIs = arr.filter(i => {
                      return i.groupId == uArr.groupId
                    })
                    if (arrIs.length <= 0) return
                    let arrV = uArr.nickList
                    arrIs[0].list.map(i => {
                      if (i) {
                        let k = arrV.find((value, index,
                          arrV) => {
                          return value.uid == i
                            .from_user.uid
                        })
                        if (k) {
                          i.from_user.nickname = k.nickname
                        }
                      }
                    })
                  }
                  state.messageListGroup = arr
                }
                // 更新会话列表信息
                arrList.map(i => {
                  if (i.group_id == data[0].group_id) {
                    i.noread = Number(i.noread) + 1 // 未读消息+1
                    i.content = payload.text // 最新消息同步
                    i.update_time = data[0].time
                    if (data[0].at_user_list.length > 0) {
                      i.at_user_list = data[0].at_user_list
                    }
                  }
                })
                // 收到消息，提升当前消息的权重（在置顶消息后）
                let maxQuan = 0
                let nowSessionIndex = 0
                let nowSessionObj = null // 当前会话对象
                let topObj = [] // 置顶的数据
                let notTopObj = [] // 非置顶的数据
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    // 收集置顶的消息
                    maxQuan = index
                  }
                  if (i.group_id == data[0].group_id) {
                    // 收集当前消息的索引位置
                    nowSessionIndex = index
                    nowSessionObj = i
                  }
                })
                // 删除会话的旧位置
                arrList.splice(nowSessionIndex, 1)
                // 更新索引位置
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    topObj.push(i)
                  } else {
                    notTopObj.push(i)
                  }
                })
                notTopObj.unshift(nowSessionObj)
                arrList = [...topObj, ...notTopObj] // 组合
                state.sessionUserList = arrList
                console.log(state.messageStop.group_id);
                if (state.messageStop.group_id.indexOf(data[0].group_id) == -
                  1) {
                  const innerAudioContext = uni.createInnerAudioContext();
                  innerAudioContext.autoplay = true;
                  innerAudioContext.src = MP3;
                  innerAudioContext.onPlay(() => {
                    console.log('开始播放');
                  });
                  innerAudioContext.play();
                }
                return
              }

            }
            if (type === 2) {
              // 图片消息
              if (data[0].session_type == 1) {
                // 更新会话列表信息
                let arrList = state.sessionUserList
                let arrListFil = arrList.filter(i => {
                  return i.to == data[0].from
                })
                // 收到好友信息，两种情况：
                // 1.本地有该好友的会话列表，插入信息即可。
                // 2.本地没有该好友会话列表，仅push该好友的会话，不更新消息记录，因为这时候更新的消息记录没有next_msgId,无法在聊天框中上拉加载更多
                if (arrListFil.length <= 0) {
                  // 本地没有该好友会话
                  // 创建本地聊天会话
                  let localSobj = {
                    content: data[0].session_content,
                    to: data[0].from,
                    from: data[0].to,
                    groupInfo: null,
                    group_id: 0,
                    is_top: 0,
                    userInfo: data[0].from_user,
                    session_id: data[0].to_session_id,
                    type: 1,
                    update_time: data[0].time,
                    noread: 0,
                    remark: ''
                  }
                  arrList.push(localSobj)
                } else {
                  // 单聊消息 更新记录
                  data[0].isCheck = false
                  let obj = {
                    to: from,
                    list: [data[0]],
                    next_msgid: 'reset'
                  }
                  let arr = state.messageList
                  let filterArr = arr.filter(i => {
                    return i.to === obj.to
                  })
                  if (filterArr.length > 0) {
                    // 已有该聊天对象，仅更新信息
                    arr.map(i => {
                      if (i.to === obj.to) {
                        i.list.push(...obj.list)
                      }
                    })
                  } else {
                    // 创建该聊天对象
                    arr.push(obj)
                  }
                  state.messageList = arr
                }
                // 更新会话列表信息
                arrList.map(i => {
                  if (i.to == from) {
                    i.noread = Number(i.noread) + 1 // 未读消息+1
                    i.content = data[0].session_content // 最新消息同步
                    i.update_time = data[0].time
                  }
                })
                // 收到消息，提升当前消息的权重（在置顶消息后）
                let maxQuan = 0
                let nowSessionIndex = 0
                let nowSessionObj = null // 当前会话对象
                let topObj = [] // 置顶的数据
                let notTopObj = [] // 非置顶的数据
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    // 收集置顶的消息
                    maxQuan = index
                  }
                  if (i.to == from) {
                    // 收集当前消息的索引位置
                    nowSessionIndex = index
                    nowSessionObj = i
                  }
                })
                // 删除会话的旧位置
                arrList.splice(nowSessionIndex, 1)
                // 更新索引位置
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    topObj.push(i)
                  } else {
                    notTopObj.push(i)
                  }
                })
                notTopObj.unshift(nowSessionObj)
                arrList = [...topObj, ...notTopObj] // 组合
                state.sessionUserList = arrList
                // 免打扰
                if (state.messageStop.chat_from_id.indexOf(String(data[0]
                    .from_user.id)) == -1) {
                  const innerAudioContext = uni.createInnerAudioContext();
                  innerAudioContext.autoplay = true;
                  innerAudioContext.src = MP3;
                  innerAudioContext.onPlay(() => {
                    console.log('开始播放');
                  });
                  innerAudioContext.play();
                }
                return
              } else {
                let arrList = state.sessionUserList
                let arrListFil = arrList.filter(i => {
                  return i.group_id == data[0].group_id
                })
                // 收到群信息，两种情况：
                // 1.本地有该群的会话列表，插入信息即可。
                // 2.本地没有该群会话列表，仅push该群的会话，不更新消息记录，因为这时候更新的消息记录没有next_msgId,无法在聊天框中上拉加载更多
                if (arrListFil.length <= 0) {
                  // 本地没有该群会话
                  // 创建本地聊天会话
                  let localSobj = {
                    content: data[0].session_content,
                    from: data[0].from,
                    groupInfo: {
                      ...data[0].group
                    },
                    group_id: data[0].group_id,
                    is_top: 0,
                    userInfo: null,
                    session_id: data[0].to_session_id,
                    type: 2,
                    update_time: data[0].time,
                    noread: 0,
                    remark: ''
                  }
                  arrList.push(localSobj)
                } else {
                  data[0].isCheck = false
                  // 群聊消息
                  let obj = {
                    groupId: data[0].group_id,
                    list: [data[0]],
                    next_msgid: 'reset'
                  }
                  let arr = state.messageListGroup
                  let filterArr = arr.filter(i => {
                    return i.groupId === obj.groupId
                  })
                  if (filterArr.length > 0) {
                    // 已有该聊天对象，仅更新信息
                    arr.map(i => {
                      if (i.groupId === obj.groupId) {
                        i.list.push(...obj.list)
                      }
                    })
                  } else {
                    // 创建该聊天对象
                    arr.push(obj)
                  }
                  // 同步修改群成员备注
                  let uArr = state.groupNick
                  if (uArr.groupId == data[0].group_id) {
                    // 只同步修改当前聊天群的 群成员备注
                    let arrIs = arr.filter(i => {
                      return i.groupId == uArr.groupId
                    })
                    if (arrIs.length <= 0) return
                    let arrV = uArr.nickList
                    arrIs[0].list.map(i => {
                      if (i) {
                        let k = arrV.find((value, index,
                          arrV) => {
                          return value.uid == i
                            .from_user.uid
                        })
                        if (k) {
                          i.from_user.nickname = k.nickname
                        }
                      }
                    })
                  }
                  state.messageListGroup = arr
                }
                arrList.map(i => {
                  if (i.group_id == data[0].group_id) {
                    i.noread = Number(i.noread) + 1 // 未读消息+1
                    i.content = '[图片]' // 最新消息同步
                    i.update_time = data[0].time
                  }
                })
                // 收到消息，提升当前消息的权重（在置顶消息后）
                let maxQuan = 0
                let nowSessionIndex = 0
                let nowSessionObj = null // 当前会话对象
                let topObj = [] // 置顶的数据
                let notTopObj = [] // 非置顶的数据
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    // 收集置顶的消息
                    maxQuan = index
                  }
                  if (i.group_id == data[0].group_id) {
                    // 收集当前消息的索引位置
                    nowSessionIndex = index
                    nowSessionObj = i
                  }
                })
                // 删除会话的旧位置
                arrList.splice(nowSessionIndex, 1)
                // 更新索引位置
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    topObj.push(i)
                  } else {
                    notTopObj.push(i)
                  }
                })
                notTopObj.unshift(nowSessionObj)
                arrList = [...topObj, ...notTopObj] // 组合
                state.sessionUserList = arrList
                if (state.messageStop.group_id.indexOf(data[0].group_id) == -
                  1) {
                  const innerAudioContext = uni.createInnerAudioContext();
                  innerAudioContext.autoplay = true;
                  innerAudioContext.src = MP3;
                  innerAudioContext.onPlay(() => {
                    console.log('开始播放');
                  });
                  innerAudioContext.play();
                }
                return
              }

            }
            if (type === 3) {
              // 语音消息
              // 文本消息
              if (data[0].session_type == 1) {
                // 更新会话列表信息
                let arrList = state.sessionUserList
                let arrListFil = arrList.filter(i => {
                  return i.to == data[0].from
                })
                // 收到好友信息，两种情况：
                // 1.本地有该好友的会话列表，插入信息即可。
                // 2.本地没有该好友会话列表，仅push该好友的会话，不更新消息记录，因为这时候更新的消息记录没有next_msgId,无法在聊天框中上拉加载更多
                if (arrListFil.length <= 0) {
                  // 本地没有该好友会话
                  // 创建本地聊天会话
                  let localSobj = {
                    content: data[0].session_content,
                    to: data[0].from,
                    from: data[0].to,
                    groupInfo: null,
                    group_id: 0,
                    is_top: 0,
                    userInfo: data[0].from_user,
                    session_id: data[0].to_session_id,
                    type: 1,
                    update_time: data[0].time,
                    noread: 0,
                    remark: ''
                  }
                  arrList.push(localSobj)
                } else {
                  data[0].isAuto = false
                  data[0].isCheck = false
                  // 单聊消息 更新记录
                  let obj = {
                    to: from,
                    list: [data[0]],
                    next_msgid: 'reset'
                  }
                  let arr = state.messageList
                  let filterArr = arr.filter(i => {
                    return i.to === obj.to
                  })
                  if (filterArr.length > 0) {
                    // 已有该聊天对象，仅更新信息
                    arr.map(i => {
                      if (i.to === obj.to) {
                        i.list.push(...obj.list)
                      }
                    })
                  } else {
                    // 创建该聊天对象
                    arr.push(obj)
                  }
                  state.messageList = arr
                }
                // 更新会话列表信息
                arrList.map(i => {
                  if (i.to == from) {
                    i.noread = Number(i.noread) + 1 // 未读消息+1
                    i.content = '[语音]' // 最新消息同步
                    i.update_time = data[0].time
                  }
                })
                // 收到消息，提升当前消息的权重（在置顶消息后）
                let maxQuan = 0
                let nowSessionIndex = 0
                let nowSessionObj = null // 当前会话对象
                let topObj = [] // 置顶的数据
                let notTopObj = [] // 非置顶的数据
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    // 收集置顶的消息
                    maxQuan = index
                  }
                  if (i.to == from) {
                    // 收集当前消息的索引位置
                    nowSessionIndex = index
                    nowSessionObj = i
                  }
                })
                // 删除会话的旧位置
                arrList.splice(nowSessionIndex, 1)
                // 更新索引位置
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    topObj.push(i)
                  } else {
                    notTopObj.push(i)
                  }
                })
                notTopObj.unshift(nowSessionObj)
                arrList = [...topObj, ...notTopObj] // 组合
                state.sessionUserList = arrList
                // 免打扰
                if (state.messageStop.chat_from_id.indexOf(String(data[0]
                    .from_user.id)) == -1) {
                  const innerAudioContext = uni.createInnerAudioContext();
                  innerAudioContext.autoplay = true;
                  innerAudioContext.src = MP3;
                  innerAudioContext.onPlay(() => {
                    console.log('开始播放');
                  });
                  innerAudioContext.play();
                }
                return
              } else {
                let arrList = state.sessionUserList
                let arrListFil = arrList.filter(i => {
                  return i.group_id == data[0].group_id
                })
                // 收到群信息，两种情况：
                // 1.本地有该群的会话列表，插入信息即可。
                // 2.本地没有该群会话列表，仅push该群的会话，不更新消息记录，因为这时候更新的消息记录没有next_msgId,无法在聊天框中上拉加载更多
                if (arrListFil.length <= 0) {
                  // 本地没有该群会话
                  // 创建本地聊天会话
                  let localSobj = {
                    content: data[0].session_content,
                    from: data[0].from,
                    groupInfo: {
                      ...data[0].group
                    },
                    group_id: data[0].group_id,
                    is_top: 0,
                    userInfo: null,
                    session_id: data[0].to_session_id,
                    type: 2,
                    update_time: data[0].time,
                    noread: 0,
                    remark: ''
                  }
                  arrList.push(localSobj)
                } else {
                  data[0].isAuto = false // 语音控制标识
                  data[0].isCheck = false
                  // 群聊消息
                  let obj = {
                    groupId: data[0].group_id,
                    list: [data[0]],
                    next_msgid: 'reset'
                  }
                  let arr = state.messageListGroup
                  let filterArr = arr.filter(i => {
                    return i.groupId === obj.groupId
                  })
                  if (filterArr.length > 0) {
                    // 已有该聊天对象，仅更新信息
                    arr.map(i => {
                      if (i.groupId === obj.groupId) {
                        i.list.push(...obj.list)
                      }
                    })
                  } else {
                    // 创建该聊天对象
                    arr.push(obj)
                  }
                  // 同步修改群成员备注
                  let uArr = state.groupNick
                  if (uArr.groupId == data[0].group_id) {
                    // 只同步修改当前聊天群的 群成员备注
                    let arrIs = arr.filter(i => {
                      return i.groupId == uArr.groupId
                    })
                    if (arrIs.length <= 0) return
                    let arrV = uArr.nickList
                    arrIs[0].list.map(i => {
                      if (i) {
                        let k = arrV.find((value, index,
                          arrV) => {
                          return value.uid == i
                            .from_user.uid
                        })
                        if (k) {
                          i.from_user.nickname = k.nickname
                        }
                      }
                    })
                  }
                  state.messageListGroup = arr
                }
                // 更新会话列表信息
                arrList.map(i => {
                  if (i.group_id == data[0].group_id) {
                    i.noread = Number(i.noread) + 1 // 未读消息+1
                    i.content = '[语音]' // 最新消息同步
                    i.update_time = data[0].time
                  }
                })
                // 收到消息，提升当前消息的权重（在置顶消息后）
                let maxQuan = 0
                let nowSessionIndex = 0
                let nowSessionObj = null // 当前会话对象
                let topObj = [] // 置顶的数据
                let notTopObj = [] // 非置顶的数据
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    // 收集置顶的消息
                    maxQuan = index
                  }
                  if (i.group_id == data[0].group_id) {
                    // 收集当前消息的索引位置
                    nowSessionIndex = index
                    nowSessionObj = i
                  }
                })
                // 删除会话的旧位置
                arrList.splice(nowSessionIndex, 1)
                // 更新索引位置
                arrList.map((i, index) => {
                  if (i.is_top == 1) {
                    topObj.push(i)
                  } else {
                    notTopObj.push(i)
                  }
                })
                notTopObj.unshift(nowSessionObj)
                arrList = [...topObj, ...notTopObj] // 组合
                state.sessionUserList = arrList
                if (state.messageStop.group_id.indexOf(data[0].group_id) == -
                  1) {
                  const innerAudioContext = uni.createInnerAudioContext();
                  innerAudioContext.autoplay = true;
                  innerAudioContext.src = MP3;
                  innerAudioContext.onPlay(() => {
                    console.log('开始播放');
                  });
                  innerAudioContext.play();
                }
                return
              }
            }
            if (type === 7) {
              // 红包消息
              let arrList = state.sessionUserList
              let arrListFil = arrList.filter(i => {
                return i.group_id == data[0].group_id
              })
              // 收到群信息，两种情况：
              // 1.本地有该群的会话列表，插入信息即可。
              // 2.本地没有该群会话列表，仅push该群的会话，不更新消息记录，因为这时候更新的消息记录没有next_msgId,无法在聊天框中上拉加载更多
              if (arrListFil.length <= 0) {
                // 本地没有该群会话
                // 创建本地聊天会话
                let localSobj = {
                  content: data[0].session_content,
                  from: data[0].from,
                  groupInfo: {
                    ...data[0].group
                  },
                  group_id: data[0].group_id,
                  is_top: 0,
                  userInfo: null,
                  session_id: data[0].to_session_id,
                  type: 2,
                  update_time: data[0].time,
                  noread: 0,
                  remark: ''
                }
                arrList.push(localSobj)
              } else {
                // 群聊消息
                let obj = {
                  groupId: data[0].group_id,
                  list: [data[0]],
                  next_msgid: 'reset'
                }
                let arr = state.messageListGroup
                let filterArr = arr.filter(i => {
                  return i.groupId === obj.groupId
                })
                if (filterArr.length > 0) {
                  // 已有该聊天对象，仅更新信息
                  arr.map(i => {
                    if (i.groupId === obj.groupId) {
                      i.list.push(...obj.list)
                    }
                  })
                } else {
                  // 创建该聊天对象
                  arr.push(obj)
                }
                // 同步修改群成员备注
                let uArr = state.groupNick
                if (uArr.groupId == data[0].group_id) {
                  // 只同步修改当前聊天群的 群成员备注
                  let arrIs = arr.filter(i => {
                    return i.groupId == uArr.groupId
                  })
                  if (arrIs.length <= 0) return
                  let arrV = uArr.nickList
                  arrIs[0].list.map(i => {
                    if (i) {
                      let k = arrV.find((value, index, arrV) => {
                        return value.uid == i.from_user
                          .uid
                      })
                      if (k) {
                        i.from_user.nickname = k.nickname
                      }
                    }
                  })
                }
                state.messageListGroup = arr
              }
              // 更新会话列表信息
              arrList.map(i => {
                if (i.group_id == data[0].group_id) {
                  i.noread = Number(i.noread) + 1 // 未读消息+1
                  i.content = '[红包]' // 最新消息同步
                  i.update_time = data[0].time
                }
              })
              // 收到消息，提升当前消息的权重（在置顶消息后）
              let maxQuan = 0
              let nowSessionIndex = 0
              let nowSessionObj = null // 当前会话对象
              let topObj = [] // 置顶的数据
              let notTopObj = [] // 非置顶的数据
              arrList.map((i, index) => {
                if (i.is_top == 1) {
                  // 收集置顶的消息
                  maxQuan = index
                }
                if (i.group_id == data[0].group_id) {
                  // 收集当前消息的索引位置
                  nowSessionIndex = index
                  nowSessionObj = i
                }
              })
              // 删除会话的旧位置
              arrList.splice(nowSessionIndex, 1)
              // 更新索引位置
              arrList.map((i, index) => {
                if (i.is_top == 1) {
                  topObj.push(i)
                } else {
                  notTopObj.push(i)
                }
              })
              notTopObj.unshift(nowSessionObj)
              arrList = [...topObj, ...notTopObj] // 组合
              state.sessionUserList = arrList
              if (state.messageStop.group_id.indexOf(data[0].group_id) == -1) {
                const innerAudioContext = uni.createInnerAudioContext();
                innerAudioContext.autoplay = true;
                innerAudioContext.src = MP3;
                innerAudioContext.onPlay(() => {
                  console.log('开始播放');
                });
                innerAudioContext.play();
              }
              return
            }
            if (type === 10) {
              // 转账消息
              // 更新会话列表信息
              let arrList = state.sessionUserList
              let arrListFil = arrList.filter(i => {
                return i.to == data[0].from
              })
              // 收到好友信息，两种情况：
              // 1.本地有该好友的会话列表，插入信息即可。
              // 2.本地没有该好友会话列表，仅push该好友的会话，不更新消息记录，因为这时候更新的消息记录没有next_msgId,无法在聊天框中上拉加载更多
              if (arrListFil.length <= 0) {
                // 本地没有该好友会话
                // 创建本地聊天会话
                let localSobj = {
                  content: data[0].session_content,
                  to: data[0].from,
                  from: data[0].to,
                  groupInfo: null,
                  group_id: 0,
                  is_top: 0,
                  userInfo: data[0].from_user,
                  session_id: data[0].to_session_id,
                  type: 1,
                  update_time: data[0].time,
                  noread: 0,
                  remark: ''
                }
                arrList.push(localSobj)
              } else {
                // 单聊消息 更新记录
                let obj = {
                  to: from,
                  list: [data[0]],
                  next_msgid: 'reset'
                }
                let arr = state.messageList
                let filterArr = arr.filter(i => {
                  return i.to === obj.to
                })
                if (filterArr.length > 0) {
                  // 已有该聊天对象，仅更新信息
                  arr.map(i => {
                    if (i.to === obj.to) {
                      i.list.push(...obj.list)
                    }
                  })
                } else {
                  // 创建该聊天对象
                  arr.push(obj)
                }
                state.messageList = arr
              }
              // 更新会话列表信息
              arrList.map(i => {
                if (i.to == from) {
                  i.noread = Number(i.noread) + 1 // 未读消息+1
                  i.content = '[转账]' // 最新消息同步
                  i.update_time = data[0].time
                }
              })
              // 收到消息，提升当前消息的权重（在置顶消息后）
              let maxQuan = 0
              let nowSessionIndex = 0
              let nowSessionObj = null // 当前会话对象
              let topObj = [] // 置顶的数据
              let notTopObj = [] // 非置顶的数据
              arrList.map((i, index) => {
                if (i.is_top == 1) {
                  // 收集置顶的消息
                  maxQuan = index
                }
                if (i.to == from) {
                  // 收集当前消息的索引位置
                  nowSessionIndex = index
                  nowSessionObj = i
                }
              })
              // 删除会话的旧位置
              arrList.splice(nowSessionIndex, 1)
              // 更新索引位置
              arrList.map((i, index) => {
                if (i.is_top == 1) {
                  topObj.push(i)
                } else {
                  notTopObj.push(i)
                }
              })
              notTopObj.unshift(nowSessionObj)
              arrList = [...topObj, ...notTopObj] // 组合
              state.sessionUserList = arrList
              // 免打扰
              if (state.messageStop.chat_from_id.indexOf(String(data[0].from_user
                  .id)) == -1) {
                const innerAudioContext = uni.createInnerAudioContext();
                innerAudioContext.autoplay = true;
                innerAudioContext.src = MP3;
                innerAudioContext.onPlay(() => {
                  console.log('开始播放');
                });
                innerAudioContext.play();
              }
              return
            }

          }
        })
      })
    },
    // 同步修改通讯录备注名
    UPDATE_USER_CHANGE_NICK(state, data) {
      // let fArr = state.myFriendsList
      let arr = state.sessionUserList
      // fArr.map( i => {
      // 	if(i.uid == data.to) {
      // 		i.remark = data.name
      // 	}
      // })
      arr.map(i => {
        if (i.to == data.to) {
          i.remark = data.name
        }
      })
      // state.myFriendsList = fArr
      state.sessionUserList = arr
    },
    // 当前群里的群成员备注
    SET_GROUP_USER_NICK(state, data) {
      state.groupNick = data
      // let arr = state.messageListGroup.filter(i => {
      // 	return i.groupId == data.groupId
      // })
      // if (arr.length <= 0) return
      // let arrV = data.nickList
      // arr[0].list.map(i => {
      // 	if (i) {
      // 		let k = arrV.find((value, index, arrV) => {
      // 			return value.uid == i.from_user.uid
      // 		})
      // 		console.log(k)
      // 		if (k) {
      // 			i.from_user.nickname = k.nickname
      // 		}
      // 	}
      // })
    },
    // 清空个人聊天记录
    CLEAR_MESSAHE_USER(state, data) {
      let arr = state.messageList
      arr.map(i => {
        if (i.to == data) {
          i.list = []
          i.next_msgid = ''
        }
      })
      let uarr = state.sessionUserList
      uarr.map(i => {
        if (i.to == data) {
          i.noread = 0
          i.content = ''
        }
      })
      state.sessionUserList = uarr
      state.messageList = arr
    },
    // 清空群聊天记录
    CLEAR_MESSAHE_GROUP(state, data) {
      let arr = state.messageListGroup
      arr.map(i => {
        if (i.groupId == data) {
          i.list = []
          i.next_msgid = ''
        }
      })
      state.messageListGroup = arr
      let uarr = state.sessionUserList
      uarr.map(i => {
        if (i.groupId == data) {
          i.noread = 0
          i.content = ''
        }
      })
      state.sessionUserList = uarr
    },
    // 同意他人好友
    UPDATE_GET_FRIEND_SESSION_LIST(state, data) {
      let uArr = state.myFriendsList // 通讯录
      let arr = state.sessionUserList // 会话列表
      let real = arr.filter(i => {
        return i.to == data.to
      })
      if (real.length <= 0) {
        arr.push(data)
      }
      state.sessionUserList = arr // 更新会话
      let uArrReal = uArr.filter(i => {
        return i.uid == data.to
      })
      if (uArrReal.length <= 0) {
        let reg = /^[A-Z]+$/
        // pySegSort([data.userInfo.nickname]),
        let uArrobj = {
          avatar: data.userInfo.avatar,
          nickname: data.userInfo.nickname,
          pinyin: reg.test(data.pinyin) ? data.pinyin : '#',
          remark: '',
          uid: data.to
        }
        uArr.push(uArrobj)
      }
      state.myFriendsList = uArr // 更新通讯录
    },
    // 存放消息数量
    SET_BOOK_MESSAGE_NUM(state, data) {
      state.bookMessageNum = data
      let ns = data.friend + data.group
      if (ns <= 0) return
      // uni.setTabBarBadge({
      //   index: 1,
      //   text: ns.toString()
      // })
    },
    // 更新会话列表
    SET_SESSION_LIST(state, data) {
      state.sessionUserList = data;
    },
    // 修改群聊是否置顶
    UPDATE_GROUP_IS_TOP_STATUS(state, data) {
      let arr = state.sessionUserList
      console.log(arr)
      arr.map(i => {
        if (i.session_id === data.session_id) {
          i.is_top = data.top
        }
      })
      state.sessionUserList = arr;
    },
    // 删除会话 单聊
    UPDATE_SESSION_USER_LIST(state, data) {
      let arr = state.sessionUserList
      let real = arr.filter(i => {
        return i.session_id != data
      })
      state.sessionUserList = real
    },
    // 删除群
    UPDATE_SESSION_GROUP_LIST(state, data) {
      let arr = state.sessionUserList
      let real = arr.filter(i => {
        return i.group_id != data
      })
      state.sessionUserList = real
    },
    // 更新群名称
    UPDATE_GROUP_NAME(state, data) {
      let arr = state.sessionUserList
      arr.map(i => {
        if (i.group_id == data.id) {
          i.groupInfo.name = data.name
        }
      })
      state.sessionUserList = arr
    },
    // 添加群聊会话
    ADD_SESSION_GROUP_LIST(state, data) {
      let arr = state.sessionUserList
      arr.push(data)
      state.sessionUserList = arr
    },
    // 创建会话列表
    ADD_USER_SESSION_LIST(state, data) {
      console.log(data);
      let arr = state.sessionUserList
      let real = arr.filter(i => {
        return i.session_id == data.id
      })
      if (real.length <= 0) {
        // 创建新的本地会话
        arr.push(data.obj)
      }
    },
    // 扫码直接进入群聊
    UPDATE_ADD_GROUP_FROM_CODE(state, data) {
      let arr = state.sessionUserList
      let real = arr.filter(i => {
        return i.group_id == data.group_id
      })
      if (real.length <= 0) {
        arr.push(data)
      }
      state.sessionUserList = arr
    },
    // �����除好友后更新本地会话列表
    UPDATE_DEL_USER_SESSION_LIST(state, data) {
      let arr = state.sessionUserList
      let real = arr.filter(i => {
        return i.to != data
      })
      state.sessionUserList = real
      console.log(state.myFriendsList)
      let uL = state.myFriendsList
      let ulR = uL.filter(i => {
        return i.uid != data
      })
      state.myFriendsList = ulR
    },
    // 存放群全部成员
    SET_GROUP_ALLMEMBERS(state, data) {
      state.groupMembersList = data
    },
    // 更新单聊会话消息已读
    UPDATE_SESSION_HAS_READ(state, data) {
      console.log(data)
      let arr = state.sessionUserList
      arr.map(i => {
        if (i.session_id == data) {
          i.noread = 0
        }
      })
      state.sessionUserList = arr
      // 更新APP角标
      let a = 0;
      arr.map(i => {
        a += i.noread;
      });
      console.log(a);
      // // #ifdef APP-PLUS
      // plus.runtime.setBadgeNumber(a)
      // // #endif
    },
    // 更新群聊天对方
    SET_GROUP_MESSAGE_LIST(state, data) {
      console.log(data)
      data.list.map(i => {
        if (i.is_revoked === 1) {
          if (state.WSURL.uid == i.from) {
            i.type = 1
            i.payload.text = "已撤回"
          } else {
            i.type = 1
            i.payload.text = "对方撤回了一条消息"
          }

        }
      })
      // 处理data, groupId 群id， list当前存储的聊天记录
      let arr = state.messageListGroup
      let filterArr = arr.filter(i => {
        return i.groupId == data.groupId
      })
      // 消息中已有该会话记录 仅更新，不push
      if (filterArr.length > 0) {
        arr.map(i => {
          if (i.groupId == data.groupId) {
            i.list = data.list
            i.next_msgid = data.next_msgid
          }
        })
        state.messageListGroup = arr
        return
      }
      state.messageListGroup.push(data)
    },
    // 更新我的红包状态
    UPDATE_GROUP_RED_STATUS(state, data) {
      console.log(data)
      let arr = state.messageListGroup
      let filterArr = arr.filter(i => {
        return i.groupId == data.groupId
      })
      console.log(arr)
      // 消息中已有该会话记录 仅更新，不push
      if (filterArr.length > 0) {
        arr.map(i => {
          if (i.groupId == data.groupId) {
            console.log(i.list)
            i.list.map(k => {
              if (k.msgid == data.msgid) {
                k.payload.user_status = 1
              }
            })
          }
        })
      }
      state.messageListGroup = arr
    },
    // 更新聊天对象
    SET_MESSAGE_LIST(state, data) {
      console.log(data)
      data.list.map(i => {
        if (i.is_revoked === 1) {
          if (state.WSURL.uid == i.from) {
            i.type = 1
            i.payload.text = "已撤回"
          } else {
            i.type = 1
            i.payload.text = "对方撤回了一条消息"
          }

        }
      })
      // 处理data, to 聊天人uid， list当前存储的聊天记录
      let arr = state.messageList
      let filterArr = arr.filter(i => {
        return i.to == data.to
      })
      // 消息中已有该会话记录 仅更新，不push
      if (filterArr.length > 0) {
        arr.map(i => {
          if (i.to == data.to) {
            i.list = data.list
            i.next_msgid = data.next_msgid
          }
        })
        state.messageList = arr
        return
      }
      state.messageList.push(data)
    },

    // 更新群内聊天记录
    UPDATE_GROUP_MESSAGE_LIST(state, data) {
      console.log(data)
      let arr = state.messageListGroup
      let filterArr = arr.filter(i => {
        return i.groupId == data.groupId
      })
      if (filterArr.length > 0) {
        // 已有该聊天对象，仅更新信息
        arr.map(i => {
          if (i.groupId == data.groupId) {
            i.list.push(...data.list)
          }
        })
      } else {
        // 创建该聊天对象
        arr.push(data)
      }
      // 更新会话列表最新消息
      let arrList = state.sessionUserList
      arrList.map(i => {
        if (i.group_id == data.groupId) {
          i.content = data.list[0].payload.text ? data.list[0].payload.text : data.list[0]
            .payload.url ? '[图片]' : '[红包]'
          i.update_time = data.list[0].time
        }
      })
      state.sessionUserList = arrList
      state.messageListGroup = arr
    },
    // 群 更新语音播放
    UPDATE_MESSAGE_AUTO_STATUS_GROUP(state, data) {
      console.log(data);
      let arr = state.messageListGroup
      console.log(arr);
      arr.map(item => {
        item.list.map(i => {
          if (i.msgid == data.msgid) {
            i.isAuto = data.status
          } else {
            i.isAuto = false
          }
        })
      })
      state.messageListGroup = arr
    },
    // 更新语音播放
    UPDATE_MESSAGE_AUTO_STATUS(state, data) {
      let arr = state.messageList
      arr.map(item => {
        item.list.map(i => {
          if (i.msgid == data.msgid) {
            i.isAuto = data.status
          } else {
            i.isAuto = false
          }
        })
      })
      state.messageList = arr
    },
    // 全部设置选中状态 群聊
    UPDATE_MESSAGE_CHEKC_ALL_GROUP(state, data) {
      let arr = state.messageListGroup
      console.log(arr);
      arr.map(item => {
        item.list.map(i => {
          if (i.msgid == data.msgid) {
            i.isCheck = true
          } else {
            i.isCheck = false
          }
        })
      })
      state.messageListGroup = arr
    },
    // 更新群 check
    UPDATE_MESSAGE_CHEKC_GROUP(state, data) {
      let arr = JSON.parse(JSON.stringify(state.messageListGroup))
      arr.map(item => {
        item.list.map(i => {
          if (i.msgid == data.msgid) {
            i.isCheck = !i.isCheck
          }
        })
      })
      state.messageListGroup = arr
      console.log(state.messageListGroup);
    },
    // 全部设置
    UPDATE_MESSAGE_CHEKC_ALL(state, data) {
      let arr = state.messageList
      arr.map(item => {
        item.list.map(i => {
          if (i.msgid == data.msgid) {
            i.isCheck = true
          } else {
            i.isCheck = false
          }
        })
      })
      state.messageList = arr
    },

    // 更新 check
    UPDATE_MESSAGE_CHEKC(state, data) {
      let arr = state.messageList
      arr.map(item => {
        item.list.map(i => {
          if (i.msgid == data.msgid) {
            i.isCheck = !i.isCheck
          }
        })
      })
      state.messageList = arr
    },
    // 更新聊天记录
    UPDATE_MESSAGE_LIST(state, data) {
      console.log(data)
      let arr = state.messageList
      let filterArr = arr.filter(i => {
        return i.to == data.to
      })
      if (filterArr.length > 0) {
        // 已有该聊天对象，仅更新信息
        arr.map(i => {
          if (i.to == data.to) {
            i.list.push(...data.list)
          }
        })
      } else {
        // 创建该聊天对象
        arr.push(data)
      }
      // 更新会话列表最新消息
      let arrList = state.sessionUserList
      arrList.map(i => {
        if (i.to == data.to) {
          i.content = data.list[0].payload.text ? data.list[0].payload.text : data.list[0]
            .type == 3 ? '[语音]' : data.list[0].type == 10 ? '[转账]' : '[图片]'
          i.update_time = data.list[0].time
        }
      })
      state.sessionUserList = arrList
      state.messageList = arr
    },
    // 撤回消息 群聊
    UPDATE_GROUP_REMOVE_MESSAGE_LIST(state, data) {
      let arr = state.messageListGroup
      arr.map(item => {
        if (item.groupId == data.groupId) {
          item.list.map(i => {
            if (i.msgid == data.msgid) {
              i.type = 1
              i.payload.text = '已撤回'
            }
          })
        }
      })
      state.messageListGroup = arr
    },
    // 撤回消息 单聊
    UPDATE_REMOVE_MESSAGE_LIST(state, data) {
      console.log(data)
      let arr = state.messageList
      arr.map(item => {
        if (item.to == data.to) {
          item.list.map(i => {
            if (i.msgid == data.msgid) {
              i.type = 1
              i.payload.text = '已撤回'
            }
          })
        }
      })
      state.messageList = arr
    },
    // 更新网络状态
    updateNetworkType(state, networkType) {
      state.networkType = networkType
      if (networkType != 'none' && !state.areaData.length) this.dispatch('getAreaData')
    },
    //设置地区数据
    setAreaData(state, areaData) {
      state.areaData = Object.freeze(areaData)
    },
    // 更新tabbar数量
    updateTabBarMassage(state, data) {
      Object.keys(data).map(key => {
        state.tabBarMessage[key] = data[key]
      })
    },
    //清除消息数量
    clearTabBarMassage(state, data) {
      Object.keys(state.tabBarMessage).map(key => {
        state.tabBarMessage[key] = 0
      })
    },
    setLocale(state, { locale }) {
      if (!locale) return
      uni.setLocale(locale.value)
      state.locale = locale
      global.i18n.locale = locale.value
      global.locale = locale.value
      this.commit('setAppTabbarType', state.appTabBarType)
    },
    setSystemInfo(state, SystemInfo) {
      state.SystemInfo = SystemInfo
    },
    setBadge(state, num) {
      state.cartNum = num;
    },
    // 设置tabBar类型
    setAppTabbarType(state, data) {
      //判断data是否为对象且是否包含type属性
      let type = typeof data === 'object' && data.hasOwnProperty('type') ? +data.type : +data
      state.appTabBarType = type || 0
      global.appTabBarType = type || 0
      this.dispatch('putAppTabbarType', type)
    },
    // 初始化APP,获取缓存的token,用户信息等其他缓存内容
    initApp(state) {
      //获取地址信息
      this.dispatch('getAreaData')
      const _userInfo = benbenStorage.getStorageSync('USER_INFO');
      const token = benbenStorage.getStorageSync('USER_TOKEN') || '';
      this.commit('saveToken', token)
      global.appTabBarType = 0
      const appTabBarType = token ? benbenStorage.getStorageSync('appTabBarType') || 0 : 0;
      state.appSearchHistory = benbenStorage.getStorageSync('appSearchHistory') || [];
      if (_userInfo) {
        state.userInfo = _userInfo;
        global.userInfo = _userInfo;
      }
      this.commit('setAppTabbarType', appTabBarType)
    },
    // 添加搜索历史
    appSearchHistoryAdd(state, data) {
      if (!data.name.trim()) return
      let appSearchHistory = state.appSearchHistory.filter(item => item.name != data.name)
      appSearchHistory.unshift(data)
      state.appSearchHistory = appSearchHistory.slice(0, 10)
      benbenStorage.setStorageSync('appSearchHistory', state.appSearchHistory);
    },
    // 删除搜索历史
    appSearchHistoryDel(state, data) {
      state.appSearchHistory = state.appSearchHistory.filter(item => item.name != data.name)
      benbenStorage.setStorageSync('appSearchHistory', state.appSearchHistory);
    },
    // 清空搜索历史
    appSearchHistoryClean(state, data) {
      state.appSearchHistory = []
      benbenStorage.setStorageSync('appSearchHistory', state.appSearchHistory);
    },
    // 更新用户信息
    updateUserInfo(state, userInfo) {
      state.userInfo = {
        ...state.userInfo,
        ...userInfo
      };
      global.userInfo = state.userInfo;
      benbenStorage.setStorageSync('USER_INFO', state.userInfo);
    },
    // 保存token
    saveToken(state, token) {
      state.token = token
      global.token = token;
      benbenStorage.setStorageSync('USER_TOKEN', token);
      this.dispatch('getCartList')
    },
    // 切换主题
    switchThemeColor(state, color) {
      state.themeColor = color;
    },
    // 退出登录
    logout(state) {
      state.cartList = [];
      state.userInfo = {};
      global.userInfo = {};
      state.verifyAgain = false; // 用户退出时二次验证为false，感觉没必要
      state.phone = '';
      this.commit('setAppTabbarType', 0)
      this.commit('saveToken', '')
      this.commit('clearTabBarMassage')
      benbenStorage.removeStorageSync('USER_INFO');
    },
    ...onlineStore?.mutations
  },
  // 从基本数据(state)派生的数据，相当于state的计算属性
  getters: {
    themeColor(state, getters) {
      let projectConfig = themeColorConfig[state.themeType]
      let themeColor = ''
      Object.keys(state.SystemInfo)?.map(key => {
        themeColor += `--benben${key}:${state.SystemInfo[key]}px;`
      })
      projectConfig?.colorConfig?.map((item, index) => {
        if (item) themeColor += `--benbenFontColor${index}:${item};`
      })
      projectConfig?.bgColorConfig?.map((item, index) => {
        if (item) themeColor += `--benbenbgColor${index}:${item};`
      })
      projectConfig?.bdColorConfig?.map((item, index) => {
        if (item) themeColor += `--benbenbdColor${index}:${item};`
      })
      projectConfig?.iconColorConfig?.map((item, index) => {
        if (item) themeColor += `--benbeniconColor${index}:${item};`
      })
      projectConfig?.btnColorConfig?.map((item, index) => {
        if (item) themeColor += `--benbenbtnColor${index}:${item};`
      })
      return themeColor
    },
    themeColorObj(state, getters) {
      let projectConfig = themeColorConfig[state.themeType]
      let themeColor = {}
      Object.keys(state.SystemInfo)?.map(key => {
        themeColor[`var(--benben${key})`] = `${state.SystemInfo[key]}px;`
      })
      projectConfig?.colorConfig?.map((item, index) => {
        if (item) themeColor[`var(--benbenFontColor${index})`] = item
      })
      projectConfig?.bgColorConfig?.map((item, index) => {
        if (item) themeColor[`var(--benbenbgColor${index})`] = item
      })
      projectConfig?.bdColorConfig?.map((item, index) => {
        if (item) themeColor[`var(--benbenbdColor${index})`] = item
      })
      projectConfig?.iconColorConfig?.map((item, index) => {
        if (item) themeColor[`var(--benbeniconColor${index})`] = item
      })
      projectConfig?.btnColorConfig?.map((item, index) => {
        if (item) themeColor[`var(--benbenbtnColor${index})`] = item
      })
      return themeColor
    },
    // 是否会员
    isMember(state) {
      if (state.userInfo && state.userInfo.user_level) {
        return true;
      } else {
        return false;
      }
    },
    ...onlineStore?.getters
  },
  // 和mutation的功能大致相同，不同之处在于 ==》1. Action 提交的是 mutation，而不是直接变更状态。 2. Action 可以包含任意异步操作。
  actions: {
    setTimeoutMessages({
      dispatch,
      commit,
      getters,
      state
    }, data) {
      state.messagePath = false
      setTimeout(() => {
        state.messagePath = true
      }, state.WSURL.config.group_message_time * 1000)
    },
    // 获取会话列表
    async setMySessionLsit({
      dispatch,
      commit,
      getters,
      state
    }, data) {
      let {
        api_token,
        uid
      } = data;
      let form = {
        from: uid,
        api_token
      };
      let res = await http.post(global.apiUrls.getSessionList, form);
      if (res.data.code === '1') {
        commit('SET_SESSION_LIST', res.data.data)
      }
    }, // 获取通讯里
    async setMyFriendsLsit({
      dispatch,
      commit,
      getters,
      state
    }, data) {
      let {
        api_token,
        uid
      } = data;
      let page = 1
      let form = {
        from: uid,
        api_token,
        size: 200,
        page
      };
      let res = await http.post(global.apiUrls.getMyFriends, form);
      console.log(res);
      let listD = []
      listD = res.data.data.data
      // 第二次
      if (res.data.data.data && res.data.data.data.length == 200) {
        form.page = 2
        let resS = await http.post(global.apiUrls.getMyFriends, form);
        console.log(resS);
        listD = [...res.data.data.data, ...resS.data.data.data]
        // 第三次
        if (resS.data.data.data.length == 200) {
          form.page = 3
          let resS3 = await http.post(global.apiUrls.getMyFriends, form);
          console.log(resS);
          listD = [...res.data.data.data, ...resS.data.data.data, ...resS3.data.data.data]
        }
      }
      let reg = /^[A-Z]+$/
      listD && listD.map(i => {
        if (!reg.test(i.pinyin)) {
          i.pinyin = '#'
        }
      })
      commit('setUserList', listD)
    },
    // 设置tabBar类型
    putAppTabbarType(state, type) {
      if (!tabbarConfig?.roleTabBarShow?.length) return
      if (!tabbarConfig?.roleTabBarShow[+type]) type = 0
      benbenStorage.setStorageSync('appTabBarType', type);
      if (DIY_TABBAR) return
      for (let index = 0; index < tabbarConfig.listNum; index++) {
        let flag = tabbarConfig.roleTabBarShow[+type].find(item => item.index == index)
        let tabBarOption = {
          index: index,
          visible: flag !== undefined,
        }
        if (flag && flag.ident) tabBarOption.text = global.i18n.t(flag.ident)
        uni.setTabBarItem(tabBarOption)
      }
    },
    // 获取地址信息
    async getAreaData({
      dispatch,
      commit,
      getters,
      state
    }) {
      let areaData1 = uni.getStorageSync('areaData1') || null;
      if (areaData1 && areaData1.time && (new Date().getTime() - areaData1.time) < 2592000000) {
        let areaData2 = uni.getStorageSync('areaData2') || null;
        let areaData3 = uni.getStorageSync('areaData3') || null;
        if (areaData1.data && areaData2.data && areaData3.data) {
          commit('setAreaData', [...areaData1.data, ...areaData2.data, ...areaData3.data]);
          return
        }
      }
      try {
        let {
          data: {
            data,
            mag,
            code
          }
        } = await http.post(global.apiUrls.getAreaData)
        if (code == 1) {
          let time = new Date().getTime()
          // data 切割为三个数组分别缓存
          const array1 = data.slice(0, 11);
          const array2 = data.slice(11, 22);
          const array3 = data.slice(22)
          uni.setStorage({
            key: 'areaData1',
            data: {
              time: time,
              data: array1,
            }
          })
          uni.setStorage({
            key: 'areaData2',
            data: {
              time: time,
              data: array2,
            }
          })
          uni.setStorage({
            key: 'areaData3',
            data: {
              time: time,
              data: array3,
            }
          })
          commit('setAreaData', [...array1, ...array2, ...array3]);
        }
      } catch (error) {
        message.info('地址信息获取失败')
      }

    },
    appClearCache({
      dispatch,
      commit,
      getters,
      state
    }) {
      /* #ifdef APP-PLUS */
      let that = this
      utils.showModal({
        title: global.i18n.t('提示'),
        content: global.i18n.t('确定要清除本地缓存？'),
        confirmColor: state.themeColor,
        success: (res) => {
          if (res.confirm) {
            let os = plus.os.name
            if (os == 'Android') {
              let main = plus.android.runtimeMainActivity()
              let sdRoot = main.getCacheDir()
              let files = plus.android.invoke(sdRoot, 'listFiles')
              let len = files.length
              if (len == 0) {
                message.info(global.i18n.t('缓存清理完成!'))
                state.appRubbishCacheSize = '0B'
                return
              }
              let completedCount = 0
              for (let i = 0; i < len; i++) {
                let filePath = '' + files[i] // 没有找到合适的方法获取路径，这样写可以转成文件路径
                plus.io.resolveLocalFileSystemURL(
                  filePath,
                  function (entry) {
                    if (entry.isDirectory) {
                      entry.removeRecursively(
                        function (entry) {
                          // 递归删除其下的所有文件及子目录
                          completedCount++
                          if (completedCount == len) {
                            message.info(global.i18n.t(
                              '缓存清理完成!'))
                            dispatch('getAppCache') // 重新计算缓存
                          }
                        },
                        function (e) {
                          console.log(e.message)
                        }
                      )
                    } else {
                      entry.remove()
                      completedCount++
                      if (completedCount == len) {
                        message.info(global.i18n.t('缓存清理完成!'))
                        dispatch('getAppCache') // 重新计算缓存
                      }
                    }
                  },
                  function (e) {
                    console.log('文件路径读取失败')
                  }
                )
              }
            } else {
              // iOS 清理缓存
              plus.cache.clear(function () {
                message.info(global.i18n.t('缓存清理完成!'))
                dispatch('getAppCache') // 重新计算缓存
              }, function (e) {
                console.log(e.message)
              })
            }
          }
        },
      })
      /* #endif */
    },
    getAppCache({
      dispatch,
      commit,
      getters,
      state
    }) {
      /* #ifdef APP-PLUS */
      plus.cache.calculate(function (size) {
        let sizeCache = parseInt(size)
        console.log('缓存大小：' + sizeCache);
        if (sizeCache == 0) {
          state.appRubbishCacheSize = '0B'
        } else if (sizeCache < 1024) {
          state.appRubbishCacheSize = sizeCache + 'B'
        } else if (sizeCache < 1048576) {
          state.appRubbishCacheSize = (sizeCache / 1024).toFixed(2) + 'KB'
        } else if (sizeCache < 1073741824) {
          state.appRubbishCacheSize = (sizeCache / 1048576).toFixed(2) + 'MB'
        } else {
          state.appRubbishCacheSize = (sizeCache / 1073741824).toFixed(2) + 'GB'
        }
      })
      /* #endif */
    },
    getAppVersion({ //获取app版本号
      dispatch,
      commit,
      getters,
      state
    }) {
      /* #ifdef APP-PLUS */
      plus.runtime.getProperty(plus.runtime.appid, (widgetInfo) => {
        state.appVersion = 'V' + widgetInfo.version
      })
      /* #endif */
    },
    // 获取购物车数量
    getCartList({
      dispatch,
      commit,
      getters,
      state
    }) {
      let setBadge = (num) => {
        // 判断是否为自定义tabbar
        if (!DIY_TABBAR) {
          if (num) {
            if (Number(num) > 99) {
              uni.setTabBarBadge({
                index: cartNumIndex,
                text: '99+'
              })
            } else {
              uni.setTabBarBadge({
                index: cartNumIndex,
                text: num + ''
              })
            }
          } else {
            uni.removeTabBarBadge({
              index: cartNumIndex
            })
          }
          commit('setBadge', num);
        } else {
          if (cartNumEdit) commit('updateTabBarMassage', { [cartNumEdit]: num });
        }
      }
      if (state.token && global.apiUrls.numberOfShoppingCart) {
        http.post(global.apiUrls.numberOfShoppingCart).then((res) => {
          if (res.data.code == 1) {
            let data = res.data.data;
            data = data > 99 && !DIY_TABBAR ? '99+' : data;
            setTimeout(() => {
              setBadge(data)
            }, 1000)
          }
        });
      } else {
        setTimeout(() => {
          setBadge(0)
        }, 1000)
      }
    },
    ...onlineStore?.actions,
  },

})
export default store;
