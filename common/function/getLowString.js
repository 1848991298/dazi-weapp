function pySegSort(arr, empty) {
	if (!String.prototype.localeCompare) return null;
	var letters = '#ABCDEFGHJKLMNOPQRSTWXYZ'.split('');
	var zh = '阿八嚓哒妸发旮哈讥咔垃痳拏噢妑七呥扨它穵夕丫帀'.split('');
	var segs = []; // 存放数据
	var res = {};
	let curr;
	var re = /[^\u4e00-\u9fa5]/; //中文正则
	var pattern = new RegExp("[`\\-~!@#$^&*()=|{}':;',\\[\\].<>《》/?~！@#￥……&*（）——|{}【】‘；：”“'。，、？12345678990]"); //特殊符号
	letters.filter((items, i) => {
		curr = {
			initial: '', //字母
			data: [] //数据
		};
		arr.map((v, index) => {
			// 特殊字符
			if (pattern.test(v)) {
				if ((!zh[i - 1] || zh[i - 1].localeCompare(v) <= 0) && v.localeCompare(zh[
					i]) == -1) {
					curr.data.push(v);
				}
			}
			// 判断首个字是否是中文
			if (re.test(v)) {
				// 英文
				if (v.toUpperCase() == items) {
					curr.data.push(v);
				}
			} else {
				// 中文
				if ((!zh[i - 1] || zh[i - 1].localeCompare(v) <= 0) && v.localeCompare(zh[i]) == -1) {
					curr.data.push(v);
				}
			}
		});

		if (curr.data.length) {
			curr.initial = letters[i];
			segs.push(curr);
		}
	});
	res.segs = Array.from(new Set(segs)); //去重
	console.log(res.segs[0].initial);
	return res.segs[0].initial;
}
export default pySegSort;
