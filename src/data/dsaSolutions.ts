// On-site solutions for selected DSA problems. Keys match `id` in dsa.ts.
// Every solution: the idea, steps, complexity, edge cases and code in Python and Java.

export interface DsaSolution {
  /** Short problem statement in our own words */
  statement: string;
  example: { input: string; output: string };
  bruteForce: string;
  idea: string;
  steps: string[];
  time: string;
  space: string;
  edgeCases: string[];
  python: string;
  java: string;
  /** C++ reference solution (optional while being backfilled) */
  cpp?: string;
  /** Interview follow-up worth preparing */
  followUp?: string;
}

export const dsaSolutions: Record<string, DsaSolution> = {
  "two-sum": {
    statement: "Given an array of integers and a target, return the indices of the two numbers that add up to the target. Exactly one answer exists, and you can't use the same element twice.",
    example: { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]" },
    bruteForce: "Check every pair with two loops. This is O(n²) time.",
    idea: "For each number x, the partner you need is target - x. Store each number you have already seen in a hash map (value → index). If the partner is already in the map, you have the answer.",
    steps: [
      "Create an empty map from value to index.",
      "Loop through the array. For each nums[i], compute need = target - nums[i].",
      "If need is in the map, return [map[need], i].",
      "Otherwise store nums[i] → i and continue.",
    ],
    time: "O(n): one pass, each map lookup is O(1) on average.",
    space: "O(n) for the map.",
    edgeCases: ["Duplicates such as [3, 3] with target 6. Checking before inserting handles this.", "Negative numbers and zero work the same way."],
    python: `def two_sum(nums, target):
    seen = {}  # value -> index
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`,
    java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>(); // value -> index
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) {
            return new int[] { seen.get(need), i };
        }
        seen.put(nums[i], i);
    }
    return new int[0];
}`,
    cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen; // value -> index
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
    followUp: "If the array is sorted, solve it with two pointers in O(1) extra space.",
  },
  "best-time-stock": {
    statement: "prices[i] is a stock's price on day i. Buy on one day and sell on a later day. Return the maximum profit, or 0 if no profit is possible.",
    example: { input: "prices = [7, 1, 5, 3, 6, 4]", output: "5 (buy at 1, sell at 6)" },
    bruteForce: "Try every buy day with every later sell day. This is O(n²).",
    idea: "The best sale on day i uses the lowest price seen before day i. Keep a running minimum and the best profit so far in a single pass.",
    steps: [
      "Set minPrice to a very large value and best to 0.",
      "For each price: update minPrice = min(minPrice, price).",
      "Update best = max(best, price - minPrice).",
      "Return best.",
    ],
    time: "O(n)",
    space: "O(1)",
    edgeCases: ["Prices that only fall, such as [7, 6, 4]: the answer is 0.", "A single day: the answer is 0."],
    python: `def max_profit(prices):
    min_price = float("inf")
    best = 0
    for p in prices:
        min_price = min(min_price, p)
        best = max(best, p - min_price)
    return best`,
    java: `public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE;
    int best = 0;
    for (int p : prices) {
        minPrice = Math.min(minPrice, p);
        best = Math.max(best, p - minPrice);
    }
    return best;
}`,
    cpp: `int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, best = 0;
    for (int p : prices) {
        minPrice = min(minPrice, p);
        best = max(best, p - minPrice);
    }
    return best;
}`,
    followUp: "If you can buy and sell many times, add every positive day-to-day difference.",
  },
  "move-zeroes": {
    statement: "Move all zeros in an array to the end while keeping the order of the non-zero numbers. Do it in place, without making a copy.",
    example: { input: "nums = [0, 1, 0, 3, 12]", output: "[1, 3, 12, 0, 0]" },
    bruteForce: "Build a new array of non-zero values and pad it with zeros. This uses O(n) extra space, which the problem doesn't allow.",
    idea: "Use two pointers. A write pointer marks where the next non-zero number goes. Scan with a read pointer and swap each non-zero number into the write position.",
    steps: [
      "Set write = 0.",
      "For read from 0 to n - 1: if nums[read] is not 0, swap nums[read] and nums[write], then write += 1.",
      "When the loop ends, every number after write is 0.",
    ],
    time: "O(n)",
    space: "O(1)",
    edgeCases: ["All zeros, or no zeros at all.", "A single element."],
    python: `def move_zeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[read], nums[write] = nums[write], nums[read]
            write += 1`,
    java: `public void moveZeroes(int[] nums) {
    int write = 0;
    for (int read = 0; read < nums.length; read++) {
        if (nums[read] != 0) {
            int tmp = nums[read];
            nums[read] = nums[write];
            nums[write] = tmp;
            write++;
        }
    }
}`,
    cpp: `void moveZeroes(vector<int>& nums) {
    int write = 0;
    for (int read = 0; read < (int)nums.size(); read++) {
        if (nums[read] != 0) {
            swap(nums[read], nums[write]);
            write++;
        }
    }
}`,
  },
  "valid-palindrome": {
    statement: "Check whether a string reads the same forwards and backwards after you remove all non-alphanumeric characters and ignore case.",
    example: { input: 's = "A man, a plan, a canal: Panama"', output: "true" },
    bruteForce: "Build a cleaned, lowercase copy and compare it with its reverse. This is O(n) time but uses O(n) extra space.",
    idea: "Put one pointer at each end. Skip characters that aren't letters or digits, compare the two characters in lowercase, and move both pointers inward.",
    steps: [
      "Set left = 0 and right = n - 1.",
      "While left < right: move left forward past non-alphanumeric characters, and move right backward the same way.",
      "If the lowercase characters differ, return false. Otherwise move both pointers inward.",
      "Return true when the pointers meet.",
    ],
    time: "O(n)",
    space: "O(1)",
    edgeCases: ["An empty string or one with only punctuation, such as \" , \": both are palindromes.", "Digits count, so \"0P\" is not a palindrome."],
    python: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True`,
    java: `public boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        while (left < right && !Character.isLetterOrDigit(s.charAt(left))) left++;
        while (left < right && !Character.isLetterOrDigit(s.charAt(right))) right--;
        if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}`,
    cpp: `bool isPalindrome(string s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        while (left < right && !isalnum((unsigned char)s[left])) left++;
        while (left < right && !isalnum((unsigned char)s[right])) right--;
        if (tolower((unsigned char)s[left]) != tolower((unsigned char)s[right])) return false;
        left++;
        right--;
    }
    return true;
}`,
  },
  "valid-anagram": {
    statement: "Return true if string t is an anagram of string s, meaning both use exactly the same letters the same number of times.",
    example: { input: 's = "anagram", t = "nagaram"', output: "true" },
    bruteForce: "Sort both strings and compare them. This is O(n log n).",
    idea: "Count the letters. Add 1 for each letter in s and subtract 1 for each letter in t. If every count ends at 0, the strings are anagrams.",
    steps: [
      "If the lengths differ, return false.",
      "Make an array of 26 counts (for lowercase letters a to z).",
      "For each index i: count[s[i]] += 1 and count[t[i]] -= 1.",
      "Return true only if every count is 0.",
    ],
    time: "O(n)",
    space: "O(1): the array always has 26 slots.",
    edgeCases: ["Different lengths: return false right away.", "For Unicode input, use a hash map instead of a 26-slot array."],
    python: `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = [0] * 26
    for a, b in zip(s, t):
        count[ord(a) - ord("a")] += 1
        count[ord(b) - ord("a")] -= 1
    return all(c == 0 for c in count)`,
    java: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    for (int c : count) {
        if (c != 0) return false;
    }
    return true;
}`,
    cpp: `bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int count[26] = {0};
    for (size_t i = 0; i < s.size(); i++) {
        count[s[i] - 'a']++;
        count[t[i] - 'a']--;
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
  },
  "contains-duplicate": {
    statement: "Return true if any value appears at least twice in the array, and false if every element is distinct.",
    example: { input: "nums = [1, 2, 3, 1]", output: "true" },
    bruteForce: "Compare every pair: O(n²). Sorting and checking neighbours is O(n log n).",
    idea: "Keep a hash set of values already seen. If the current value is already in the set, you have found a duplicate.",
    steps: [
      "Create an empty set.",
      "For each number: if it is in the set, return true. Otherwise add it.",
      "Return false after the loop.",
    ],
    time: "O(n) on average.",
    space: "O(n) for the set.",
    edgeCases: ["An empty array or a single element: return false.", "Negative numbers work the same way."],
    python: `def contains_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    java: `public boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return true; // add() returns false if x was already there
    }
    return false;
}`,
    cpp: `bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> seen;
    for (int x : nums) {
        if (!seen.insert(x).second) return true; // insert fails if x already there
    }
    return false;
}`,
  },
  "valid-parentheses": {
    statement: "Given a string of the brackets ( ) { } [ ], return true if every opening bracket is closed by the same type in the correct order.",
    example: { input: 's = "([]{})"', output: "true" },
    bruteForce: "Repeatedly remove \"()\", \"[]\" and \"{}\" until nothing changes. This is O(n²).",
    idea: "Use a stack. Push every opening bracket. For a closing bracket, the top of the stack must be its matching opener. At the end the stack must be empty.",
    steps: [
      "Map each closing bracket to its opener: ) → (, ] → [, } → {.",
      "For each character: if it is an opener, push it.",
      "If it is a closer, and the stack is empty or the top doesn't match, return false. Otherwise pop.",
      "Return true only if the stack is empty.",
    ],
    time: "O(n)",
    space: "O(n) for the stack.",
    edgeCases: ["Only openers, such as \"((\": the stack is not empty, so false.", "A closer first, such as \")(\": the stack is empty, so false."],
    python: `def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)
    return not stack`,
    java: `public boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char ch : s.toCharArray()) {
        if (ch == '(' || ch == '[' || ch == '{') {
            stack.push(ch);
        } else {
            if (stack.isEmpty()) return false;
            char open = stack.pop();
            if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) {
                return false;
            }
        }
    }
    return stack.isEmpty();
}`,
    cpp: `bool isValid(string s) {
    stack<char> st;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') {
            st.push(ch);
        } else {
            if (st.empty()) return false;
            char open = st.top(); st.pop();
            if ((ch == ')' && open != '(') || (ch == ']' && open != '[') || (ch == '}' && open != '{')) {
                return false;
            }
        }
    }
    return st.empty();
}`,
  },
  "reverse-linked-list": {
    statement: "Reverse a singly linked list and return the new head.",
    example: { input: "1 → 2 → 3 → 4 → 5", output: "5 → 4 → 3 → 2 → 1" },
    bruteForce: "Copy the values into an array and rebuild the list backwards. This uses O(n) extra space.",
    idea: "Walk the list once and turn each next pointer around. Keep three pointers: prev, curr and the saved next node.",
    steps: [
      "Set prev = null and curr = head.",
      "While curr is not null: save nxt = curr.next, set curr.next = prev, then move prev = curr and curr = nxt.",
      "When the loop ends, prev is the new head.",
    ],
    time: "O(n)",
    space: "O(1)",
    edgeCases: ["An empty list (head is null): return null.", "A single node: it is returned unchanged."],
    python: `def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    return prev`,
    java: `public ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode nxt = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
    cpp: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
    followUp: "Interviewers often ask for the recursive version too. It uses O(n) stack space.",
  },
  "binary-search": {
    statement: "Given a sorted array and a target, return the index of the target, or -1 if it is not in the array. The solution must run in O(log n).",
    example: { input: "nums = [-1, 0, 3, 5, 9, 12], target = 9", output: "4" },
    bruteForce: "Scan from left to right: O(n).",
    idea: "Compare the target with the middle element. Because the array is sorted, you can throw away the half that can't contain the target, and halve the search space each step.",
    steps: [
      "Set low = 0 and high = n - 1.",
      "While low <= high: mid = low + (high - low) / 2.",
      "If nums[mid] equals the target, return mid. If it is smaller, set low = mid + 1. Otherwise set high = mid - 1.",
      "Return -1 when the loop ends.",
    ],
    time: "O(log n)",
    space: "O(1)",
    edgeCases: ["The target is smaller than every element or larger than every element.", "Write mid = low + (high - low) / 2 to avoid integer overflow in Java and C++."],
    python: `def search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
    java: `public int search(int[] nums, int target) {
    int low = 0, high = nums.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
    cpp: `int search(vector<int>& nums, int target) {
    int low = 0, high = (int)nums.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
  },
  "climbing-stairs": {
    statement: "You climb a staircase of n steps, taking 1 or 2 steps at a time. In how many distinct ways can you reach the top?",
    example: { input: "n = 4", output: "5" },
    bruteForce: "Plain recursion ways(n) = ways(n - 1) + ways(n - 2) recomputes the same values again and again, so it takes O(2ⁿ) time.",
    idea: "To reach step n, your last move came from step n - 1 or step n - 2. So ways(n) = ways(n - 1) + ways(n - 2), the Fibonacci pattern. Build it from the bottom and keep only the last two values.",
    steps: [
      "If n <= 2, return n.",
      "Set a = 1 (ways to reach step 1) and b = 2 (ways to reach step 2).",
      "For steps 3 to n: set a, b = b, a + b.",
      "Return b.",
    ],
    time: "O(n)",
    space: "O(1)",
    edgeCases: ["n = 1 gives 1 and n = 2 gives 2.", "For large n the count grows fast. In Java, use long once n goes above about 45."],
    python: `def climb_stairs(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
    java: `public int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
    cpp: `int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
    followUp: "Explain how this is the simplest dynamic programming problem: a state, a transition and base cases.",
  },
  "kadane": {
    statement: "Given an integer array (which may contain negatives), find the contiguous subarray with the largest sum and return that sum.",
    example: { input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]", output: "6 (the subarray [4, -1, 2, 1])" },
    bruteForce: "Try every start and end index and sum each subarray. That is O(n²) (or O(n³) if you re-sum each time).",
    idea: "Walk left to right keeping the best sum of a subarray that ends at the current index. At each number you have one choice: extend the previous subarray, or start fresh from this number. Pick whichever is larger, and track the best seen so far.",
    steps: [
      "Set cur = nums[0] and best = nums[0].",
      "For each next number x: cur = max(x, cur + x). Starting fresh (x) wins when the running sum has gone negative.",
      "Update best = max(best, cur).",
      "After the pass, best is the answer.",
    ],
    time: "O(n): a single pass.",
    space: "O(1): just two running values.",
    edgeCases: ["All negatives, like [-1, -2, -3]: the answer is the largest single element (-1), which the max(x, cur+x) step handles.", "A single element array returns that element."],
    python: `def max_subarray(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
    java: `public int maxSubArray(int[] nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i]);
        best = Math.max(best, cur);
    }
    return best;
}`,
    cpp: `int maxSubArray(vector<int>& nums) {
    int cur = nums[0], best = nums[0];
    for (size_t i = 1; i < nums.size(); i++) {
        cur = max(nums[i], cur + nums[i]);
        best = max(best, cur);
    }
    return best;
}`,
    followUp: "If asked to return the subarray itself (not just the sum), track the start and end indices whenever you start fresh or beat the best.",
  },
  "house-robber": {
    statement: "Each house holds some money. You cannot rob two adjacent houses. Return the maximum money you can rob along the street.",
    example: { input: "nums = [2, 7, 9, 3, 1]", output: "12 (rob houses 0, 2 and 4: 2 + 9 + 1)" },
    bruteForce: "Try every valid subset of non-adjacent houses. That explodes to O(2ⁿ).",
    idea: "At each house you choose: skip it (keep the best up to the previous house), or rob it (its money plus the best up to two houses back). Carry just those two running bests instead of a full array.",
    steps: [
      "Keep prev2 = best up to two houses back, prev1 = best up to the previous house. Both start at 0.",
      "For each house x: cur = max(prev1, prev2 + x).",
      "Slide the window: prev2 = prev1, prev1 = cur.",
      "prev1 is the answer at the end.",
    ],
    time: "O(n): one pass.",
    space: "O(1): two running values.",
    edgeCases: ["Empty array returns 0.", "One house returns its own money.", "Two houses return the larger of the two."],
    python: `def rob(nums):
    prev2, prev1 = 0, 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1`,
    java: `public int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int cur = Math.max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    cpp: `int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int cur = max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    followUp: "House Robber II arranges the houses in a circle: run this twice, once excluding the first house and once excluding the last, and take the max.",
  },
  "coin-change": {
    statement: "Given coin denominations and a target amount, return the fewest coins that make the amount, or -1 if it cannot be made. You have unlimited coins of each type.",
    example: { input: "coins = [1, 2, 5], amount = 11", output: "3 (5 + 5 + 1)" },
    bruteForce: "Greedily taking the largest coin fails (coins = [1, 3, 4], amount 6 is 3+3, not 4+1+1). Trying every combination is exponential.",
    idea: "Build the answer for every amount from 0 up to the target. The fewest coins for amount a is 1 plus the best among (a - coin) for every coin that fits. This bottom-up DP reuses smaller answers.",
    steps: [
      "Make dp of size amount+1, filled with a large value (infinity). dp[0] = 0.",
      "For each amount a from 1 to target, try every coin c ≤ a: dp[a] = min(dp[a], dp[a - c] + 1).",
      "If dp[amount] is still infinity, the amount is impossible: return -1.",
      "Otherwise return dp[amount].",
    ],
    time: "O(amount × number of coins).",
    space: "O(amount) for the dp array.",
    edgeCases: ["amount = 0 returns 0 (no coins needed).", "No coin fits, like coins = [2], amount = 3: return -1.", "Use a sentinel like amount+1 for infinity so dp[a-c]+1 never overflows."],
    python: `def coin_change(coins, amount):
    INF = amount + 1
    dp = [0] + [INF] * amount
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return dp[amount] if dp[amount] != INF else -1`,
    java: `public int coinChange(int[] coins, int amount) {
    int INF = amount + 1;
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, INF);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
        }
    }
    return dp[amount] == INF ? -1 : dp[amount];
}`,
    cpp: `int coinChange(vector<int>& coins, int amount) {
    int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1);
        }
    }
    return dp[amount] == INF ? -1 : dp[amount];
}`,
    followUp: "A follow-up asks for the number of distinct ways to make the amount (Coin Change II): same DP, but add the ways instead of taking a minimum.",
  },
  "longest-substring": {
    statement: "Return the length of the longest substring of a string that has no repeating characters.",
    example: { input: 's = "abcabcbb"', output: '3 (the substring "abc")' },
    bruteForce: "Check every substring for all-unique characters. That is O(n²) substrings × O(n) to check = O(n³).",
    idea: "Use a sliding window with two pointers. Keep the last index you saw each character. When a character repeats inside the window, jump the left edge to just past its previous position. The window always holds a run with no repeats.",
    steps: [
      "Keep a map of character → last index seen, a left pointer start = 0, and best = 0.",
      "Move the right pointer i across the string. If the current char was seen at index ≥ start, set start = seen[char] + 1.",
      "Record seen[char] = i, then update best = max(best, i - start + 1).",
      "Return best.",
    ],
    time: "O(n): each character is visited once.",
    space: "O(k) where k is the size of the character set in the window.",
    edgeCases: ['Empty string returns 0.', 'All same characters, like "bbbb", returns 1.', 'The repeat check must use ≥ start, not just "in map", so characters left behind the window do not shrink it wrongly (e.g. "abba").'],
    python: `def length_of_longest(s):
    seen = {}
    start = best = 0
    for i, c in enumerate(s):
        if c in seen and seen[c] >= start:
            start = seen[c] + 1
        seen[c] = i
        best = max(best, i - start + 1)
    return best`,
    java: `public int lengthOfLongest(String s) {
    Map<Character, Integer> seen = new HashMap<>();
    int start = 0, best = 0;
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (seen.containsKey(c) && seen.get(c) >= start) {
            start = seen.get(c) + 1;
        }
        seen.put(c, i);
        best = Math.max(best, i - start + 1);
    }
    return best;
}`,
    cpp: `int lengthOfLongest(string s) {
    unordered_map<char, int> seen;
    int start = 0, best = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];
        if (seen.count(c) && seen[c] >= start) {
            start = seen[c] + 1;
        }
        seen[c] = i;
        best = max(best, i - start + 1);
    }
    return best;
}`,
    followUp: "If the alphabet is fixed (say lowercase a–z), replace the map with a size-26 array of last-seen indices for O(1) space.",
  },
  "min-size-subarray": {
    statement: "Given a target and an array of positive integers, return the length of the shortest contiguous subarray whose sum is at least the target, or 0 if none exists.",
    example: { input: "target = 7, nums = [2, 3, 1, 2, 4, 3]", output: "2 (the subarray [4, 3])" },
    bruteForce: "Check every subarray's sum. That is O(n²) with running sums, or O(n³) naively.",
    idea: "Grow a window to the right, adding to a running sum. The moment the sum reaches the target, shrink from the left as far as you can while staying at or above the target, recording the smallest width. Because all numbers are positive, shrinking only lowers the sum, so this is safe.",
    steps: [
      "Keep start = 0, running sum = 0, best = infinity.",
      "For each right index i, add nums[i] to sum.",
      "While sum ≥ target: record best = min(best, i - start + 1), subtract nums[start], and advance start.",
      "Return best if it changed, otherwise 0.",
    ],
    time: "O(n): each index enters and leaves the window once.",
    space: "O(1).",
    edgeCases: ["No subarray reaches the target: return 0.", "A single element already ≥ target gives length 1.", "This two-pointer shrink works only because all numbers are positive."],
    python: `def min_subarray_len(target, nums):
    start = 0
    total = 0
    best = float("inf")
    for i, x in enumerate(nums):
        total += x
        while total >= target:
            best = min(best, i - start + 1)
            total -= nums[start]
            start += 1
    return best if best != float("inf") else 0`,
    java: `public int minSubArrayLen(int target, int[] nums) {
    int start = 0, total = 0, best = Integer.MAX_VALUE;
    for (int i = 0; i < nums.length; i++) {
        total += nums[i];
        while (total >= target) {
            best = Math.min(best, i - start + 1);
            total -= nums[start++];
        }
    }
    return best == Integer.MAX_VALUE ? 0 : best;
}`,
    cpp: `int minSubArrayLen(int target, vector<int>& nums) {
    int start = 0, total = 0, best = INT_MAX;
    for (int i = 0; i < (int)nums.size(); i++) {
        total += nums[i];
        while (total >= target) {
            best = min(best, i - start + 1);
            total -= nums[start++];
        }
    }
    return best == INT_MAX ? 0 : best;
}`,
    followUp: "If numbers can be negative, the sliding window breaks; you would use prefix sums with a monotonic deque instead.",
  },
  "search-rotated": {
    statement: "A sorted array was rotated at an unknown pivot. Return the index of a target value, or -1 if it is not present. Aim for O(log n).",
    example: { input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0", output: "4" },
    bruteForce: "A linear scan is O(n) and ignores the sorted structure.",
    idea: "Binary search still works. At each midpoint, one of the two halves is always properly sorted. Check which half is sorted, see whether the target lies inside that sorted half's range, and discard the other half.",
    steps: [
      "Keep lo = 0, hi = n - 1. While lo ≤ hi, take mid = (lo + hi) / 2.",
      "If nums[mid] == target, return mid.",
      "If the left half nums[lo..mid] is sorted (nums[lo] ≤ nums[mid]): if target is in [nums[lo], nums[mid]), go left (hi = mid - 1), else go right (lo = mid + 1).",
      "Otherwise the right half is sorted: if target is in (nums[mid], nums[hi]], go right, else go left.",
      "Return -1 if the loop ends.",
    ],
    time: "O(log n).",
    space: "O(1).",
    edgeCases: ["No rotation (already sorted) still works.", "Single element array.", "Use ≤ when comparing nums[lo] and nums[mid] so a two-element sorted half is handled."],
    python: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
    java: `public int search(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (nums[mid] == target) return mid;
        if (nums[lo] <= nums[mid]) {
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
    cpp: `int search(vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo <= hi) {
        int mid = (lo + hi) / 2;
        if (nums[mid] == target) return mid;
        if (nums[lo] <= nums[mid]) {
            if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
    followUp: "With duplicates allowed (Search in Rotated Sorted Array II), nums[lo] == nums[mid] becomes ambiguous; you move lo forward by one, which makes the worst case O(n).",
  },
  "container-water": {
    statement: "Each number is the height of a vertical line on the x-axis. Pick two lines that, together with the x-axis, hold the most water. Return that maximum area.",
    example: { input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]", output: "49 (lines at index 1 and 8)" },
    bruteForce: "Try every pair of lines and compute the area. That is O(n²).",
    idea: "Start with the widest container: one pointer at each end. The area is width × the shorter of the two lines. Moving the taller line inward can only lose width without raising the limiting height, so always move the shorter line inward, hoping for a taller one.",
    steps: [
      "Set i = 0, j = n - 1, best = 0.",
      "While i < j: area = (j - i) × min(height[i], height[j]); update best.",
      "Move the pointer at the shorter line inward (if equal, move either).",
      "Return best.",
    ],
    time: "O(n): the two pointers meet in one pass.",
    space: "O(1).",
    edgeCases: ["Exactly two lines: the answer is just min(those two) × 1.", "Many equal heights still work.", "The area is limited by the shorter line, so moving the taller line can never help."],
    python: `def max_area(height):
    i, j = 0, len(height) - 1
    best = 0
    while i < j:
        best = max(best, (j - i) * min(height[i], height[j]))
        if height[i] < height[j]:
            i += 1
        else:
            j -= 1
    return best`,
    java: `public int maxArea(int[] height) {
    int i = 0, j = height.length - 1, best = 0;
    while (i < j) {
        best = Math.max(best, (j - i) * Math.min(height[i], height[j]));
        if (height[i] < height[j]) i++;
        else j--;
    }
    return best;
}`,
    cpp: `int maxArea(vector<int>& height) {
    int i = 0, j = (int)height.size() - 1, best = 0;
    while (i < j) {
        best = max(best, (j - i) * min(height[i], height[j]));
        if (height[i] < height[j]) i++;
        else j--;
    }
    return best;
}`,
    followUp: "Do not confuse this with Trapping Rain Water, which sums water held above every bar rather than between just two lines.",
  },
};

export const solvedIds = new Set(Object.keys(dsaSolutions));
