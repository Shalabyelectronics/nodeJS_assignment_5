// https://leetcode.com/problems/remove-element/submissions/2228446616/

var removeElement = function (nums, val) {
  let k = 0;
  for (const num of nums) {
    if (num !== val) {
      nums[k] = num;
      k++;
    }
  }
  return k;
};
