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
    followUp: "Explain how this is the simplest dynamic programming problem: a state, a transition and base cases.",
  },
};

export const solvedIds = new Set(Object.keys(dsaSolutions));
