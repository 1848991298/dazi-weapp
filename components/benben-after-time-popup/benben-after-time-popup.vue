<template>
  <benben-popup v-model="popupShow" :z-index="zIndex" mode="bottom">
    <view class="time_popup">
      <view v-if="multiple" class="after_time_head justify-between">
        <text class="after_time_title">{{ title }}</text>
        <text @click="confirmCheckeds">{{ $t('确定') }}</text>
      </view>
      <view v-else class="after_time_head">
        <text class="after_time_title">{{ title }}</text>
        <text @tap="popupShow = false" class="fu-iconfont2">&#59029;</text>
      </view>
      <view class="after_time_body">
        <scroll-view :scroll-into-view="leftScrollIntoView" class="left_scroll" scroll-y>
          <view
            :id="'left-' + item.value"
            @tap="activeIndex = i"
            class="left_time"
            :class="{ active_date: activeIndex == i }"
            v-for="(item, i) in dateList"
          >
            {{ item.lable }}
            <view class="radius_top"></view>
            <view class="radius_bottom"></view>
          </view>
        </scroll-view>
        <scroll-view class="right_scroll" :scroll-into-view="RightScrollIntoView" scroll-y>
          <view
            :id="getRightId(item.dateTime)"
            :class="{ active_time: getChecked(item), 'text-gray': item.isDST }"
            @tap="handlerTime(item)"
            class="right_time"
            v-for="(item, i) in childData"
          >
            {{ item.lable }}
            <text v-if="showTimeRange && item.label2">- {{ item.label2 }}</text>
            <text v-if="item.isDST">({{ $t('休息') }})</text>
            <text v-if="getChecked(item)" class="fu-iconfont2">&#xe7d8;</text>
          </view>
        </scroll-view>
      </view>
    </view>
  </benben-popup>
</template>
<script>
/**
 * benben-after-time-popup 未来时间选择弹窗
 * @description 弹出层容器，用于展示弹窗时间选择弹窗
 * @property {Boolean} v-model / value 弹窗开启关闭
 * @property {Boolean} z-index 弹窗层级
 * @property {Boolean} expand 往后拓展天数
 * @property {Boolean} isShowNow 是否显当前时间
 * @property {Number, String} nowText 当前时间文本
 * @example <benben-after-time-popup v-model="show"></benben-after-time-popup>
 */
import Dayjs from '@/libs/day.js'
export default {
  name: 'benben-after-time-popup',
  props: {
    // 是否多选
    multiple: {
      type: Boolean,
      default: true,
    },
    // 是否显示时间区间
    showTimeRange: {
      type: Boolean,
      default: true,
    },
    value: {
      type: Boolean,
      default: false,
    },
    asyncChange: {
      type: Boolean,
      default: false,
    },
    zIndex: {
      type: [Number, String],
      default: '99',
    },
    lable: {
      type: [Number, String, Array],
      default: '',
    },
    dateTime: {
      type: [Number, String, Array],
      default: '',
    },
    isShowNow: {
      type: Boolean,
      default: true,
    },
    title: {
      type: [Number, String],
      default: global.i18n.t('选择时间'),
    },
    nowText: {
      type: [Number, String],
      default: global.i18n.t('立即送出'),
    },
    expand: {
      type: [Number, String],
      default: 3,
    },
    startTime: {
      type: [String],
      default: '09:00',
    },
    endTime: {
      type: [String],
      default: '18:00',
    },
    timeInterval: {
      type: [Number, String],
      default: 30,
    },
    // 动态日期数据
    dayList: {
      type: Array,
      default: () => [],
    },
    // 休息时间
    breakTime: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      today: Dayjs(),
      dateList: [],
      activeIndex: 0,
      leftScrollIntoView: '',
      RightScrollIntoView: '',
      currentTime: '',
      currentText: '',
      currentTextArr: [],
      currentTimeArr: [],
    }
  },
  created() {
    this.initTimeFn()
  },
  computed: {
    popupShow: {
      get() {
        return this.value
      },
      set(value) {
        this.$emit('input', value)
      },
    },
    childData() {
      let activeItem = this.dateList[this.activeIndex]
      if (!activeItem) return []
      return activeItem.child
    },
  },
  watch: {
    dayList: {
      handler(val, old) {
        if (val !== old) this.initTimeFn()
      },
      immediate: true,
      deep: true,
    },
    startTime: {
      handler(val, old) {
        if (val !== old) this.initTimeFn()
      },
      immediate: true,
      deep: true,
    },
    endTime: {
      handler(val, old) {
        if (val !== old) this.initTimeFn()
      },
      immediate: true,
      deep: true,
    },
    dateTime: {
      handler(value) {
        if (value && value !== this.currentTime) this.currentTime = value
      },
      immediate: true,
    },
    value: {
      handler(value) {
        if (!value) {
          this.leftScrollIntoView = ''
          this.RightScrollIntoView = ''
          return
        }
        let newToday = Dayjs()
        if (parseInt(newToday.toDate().getTime() / 60000) > parseInt(this.today.toDate().getTime() / 60000)) {
          this.today = newToday
          this.initTime()
        }
        let activeIndex = this.dateList.findIndex((item) => this.currentTime.indexOf(item.value) != -1)
        this.activeIndex = activeIndex == -1 ? 0 : activeIndex
        if (this.dateTime && activeIndex != -1) {
          setTimeout(() => {
            this.leftScrollIntoView = 'left-' + this.dateTime.split(' ')[0]
            this.RightScrollIntoView = this.getRightId(this.dateTime)
          }, 100)
        }
      },
      immediate: true,
    },
    breakTime: {
      handler(val) {
        this.initTimeFn()
      },
      immediate: true,
      deep: true,
    },
  },
  mounted() {},
  methods: {
    getChecked(item) {
      if (this.multiple) {
        return this.currentTimeArr.includes(item.dateTime)
      } else {
        return item.dateTime == this.currentTime
      }
    },
    initTimeFn() {
      this.setTimeoutFn && clearTimeout(this.setTimeoutFn)
      this.setTimeoutFn = setTimeout(() => {
        this.initTime()
        this.setTimeoutFn = null
      }, 200)
    },
    getRightId(dateTime) {
      return 'right-' + dateTime.replace(/[ :]/g, '')
    },
    /** 多选模式，点击右上角，确定按钮 */
    confirmCheckeds() {
      if (!this.currentTimeArr.length) return this.$message.info(global.i18n.t('请选择时间'))
      this.$emit('input', false)
      this.$emit('update:date-time', this.currentTimeArr)
      this.$emit('update:lable', this.currentTextArr)
      this.$emit('change', { value: this.currentTimeArr, lable: this.currentTextArr })
    },
    /** 选择单个时间点 - 1 */
    handlerTime(item) {
      if (item.isDST) return
      if (this.multiple) {
        if (this.getChecked(item)) {
          this.currentTimeArr = this.currentTimeArr.filter((i) => i != item.dateTime)
          this.currentTextArr = this.currentTextArr.filter((i) => i != item.dateText)
        } else {
          this.currentTimeArr.push(item.dateTime)
          this.currentTextArr.push(item.dateText)
        }
      } else {
        this.currentTime = item.dateTime
        this.currentText = item.dateText
      }
      this.confirm()
    },
    /** 选择单个时间点 - 2 */
    confirm() {
      if (!this.multiple) {
        if (!this.currentTime) return this.$message.info(global.i18n.t('请选择时间'))
        this.$emit('input', false)
        this.$emit('update:date-time', this.currentTime)
        this.$emit('update:lable', this.currentText)
        this.$emit('change', { value: this.currentTime, lable: this.currentText })
      }
    },
    initTime() {
      if (this.dayList?.length) return (this.dateList = this.dayList)
      let dates = []
      const { today } = this
      for (let i = 0; i < +this.expand; i++) {
        const value = today.add(i, 'day').format('YYYY-MM-DD')
        let lable = ''
        let nowTime = false
        switch (i) {
          case 0:
            lable = global.i18n.t('今天')
            nowTime = today
            break
          case 1:
            lable = global.i18n.t('明天')
            break
          case 2:
            lable = global.i18n.t('后天')
            break
          default:
            lable = value
            break
        }
        let child = this.getDateTime(`${value} ${this.startTime}`, `${value} ${this.endTime}`, +this.timeInterval, lable, nowTime)
        if (child.length) {
          dates.push({ lable, child, value })
        }
      }
      this.dateList = dates
    },
    // 判断是再休息时间之外
    getIsDSt(i) {
      if (!this.breakTime.length) return false
      let cDay = i.format('YYYY-MM-DD')
      let isDST = this.breakTime.find((breakItem) => {
        const breakStart = Dayjs(cDay + ' ' + breakItem.startTime)
        const breakEnd = Dayjs(cDay + ' ' + breakItem.endTime)
        if (breakStart <= i && breakEnd >= i) return true
      })
      return isDST ? true : false
    },
    getDateTime(startTime, endTime, timeInterval, lable, nowTime = false) {
      const start = Dayjs(startTime)
      const end = Dayjs(endTime)
      const times = []
      for (let i = start; i <= end; i = i.add(timeInterval, 'minute')) {
        let gapTimeStr = i.add(timeInterval - 1, 'minute').format('HH:mm')
        if (nowTime && nowTime >= i) {
          if (times.length || !this.isShowNow) continue
          let isDST = this.getIsDSt(nowTime)
          if (!isDST) {
            times.push({
              lable: this.nowText,
              value: nowTime.format('HH:mm'),
              label2: '',
              value2: '',
              isDST: isDST,
              dateText: this.nowText,
              dateTime: nowTime.format('YYYY-MM-DD HH:mm'),
            })
          }
          continue
        }
        let aTime = i.format('HH:mm')
        times.push({
          lable: aTime,
          value: aTime,
          label2: gapTimeStr,
          value2: gapTimeStr,
          isDST: this.getIsDSt(i),
          dateText: `${lable} ${aTime}`,
          dateTime: i.format('YYYY-MM-DD HH:mm'),
        })
      }
      return times
    },
  },
}
</script>
<style scoped lang="scss">
.after_time_head {
  line-height: 88rpx;
  padding: 0 24rpx;
  display: flex;
  background: var(--benben-after-time-left-bg, #f8f8f8);
  .after_time_title {
    margin-left: 30rpx;
    flex: 1;
    text-align: center;
    font-size: 32rpx;
  }
  .fu-iconfont2 {
    font-size: 20rpx;
    color: var(--benben-after-time-close-color, #999);
  }
}
.time_popup {
  background-color: var(--benben-after-time-bg, #ffffff);
  color: var(--benben-after-time-color, #333333);
  border-radius: 24rpx 24rpx 0 0;
  overflow: hidden;
}
.after_time_body {
  height: 750rpx;
  display: flex;
  font-weight: 500;
  font-size: 28rpx;
  .left_scroll {
    width: 250rpx;
    height: 100%;
    background: var(--benben-after-time-left-bg, #f8f8f8);
    background-size: 100% auto;
    .left_time {
      line-height: 104rpx;
      text-align: center;
      background: var(--benben-after-time-left-bg, #f8f8f8);
      background-size: 100% auto;
      position: relative;
      &:first-child .radius_top {
        display: none;
      }
      .radius_bottom {
        position: absolute;
        bottom: -16rpx;
        right: 0;
        width: 16rpx;
        height: 16rpx;
        background: var(--benben-after-time-bg, #ffffff);
        background-size: 100% auto;
        overflow: hidden;
        display: none;
        z-index: 1;

        &::before {
          content: '';
          width: 200%;
          height: 200%;
          position: absolute;
          top: 0;
          right: 0;
          border-radius: 50%;
          background: var(--benben-after-time-left-bg, #f8f8f8);
          background-size: 100% auto;
        }
      }
      .radius_top {
        position: absolute;
        top: -16rpx;
        right: 0;
        width: 16rpx;
        height: 16rpx;
        background: var(--benben-after-time-bg, #ffffff);
        background-size: 100% auto;
        display: none;
        overflow: hidden;
        z-index: 1;
        &::before {
          content: '';
          width: 200%;
          height: 200%;
          position: absolute;
          bottom: 0;
          right: 0;
          border-radius: 50%;
          background: var(--benben-after-time-left-bg, #f8f8f8);
          background-size: 100% auto;
        }
      }
    }
    .active_date {
      background: var(--benben-after-time-bg, #ffffff);
      .radius_bottom {
        display: block;
      }
      .radius_top {
        display: block;
      }
    }
  }
  .right_scroll {
    width: 500rpx;
    height: 100%;
    padding-left: 32rpx;
    .right_time {
      position: relative;
      line-height: 104rpx;
      padding-right: 32rpx;
      display: flex;
      &.active_time {
        color: var(--benben-after-time-active-color, #fc9c3a);
        .fu-iconfont2 {
          margin-left: auto;
          font-size: 20rpx;
        }
      }
      &:last-child::after {
        display: none;
      }
      &::after {
        @include bottom-line(var(--benben-after-time-bottom-line, #f8f8f8));
      }
    }
  }
}
</style>
