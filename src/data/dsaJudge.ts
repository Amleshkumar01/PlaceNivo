// In-browser judge problems. Each problem maps to a DsaProblem `id`, so passing
// all tests marks that problem solved and feeds the streak.
//
// Model: the user implements a function; a fixed `main` in the starter reads
// stdin and prints stdout. Tests compare trimmed stdout exactly. Keeping I/O in
// the starter (not the user's function) means we never serialize across
// languages. Add a problem by appending to `judgeProblems`.

export type JudgeLang = "python" | "java" | "cpp";

export const judgeLanguages: { id: JudgeLang; label: string; monaco: string }[] = [
  { id: "python", label: "Python", monaco: "python" },
  { id: "java", label: "Java", monaco: "java" },
  { id: "cpp", label: "C++", monaco: "cpp" },
];

export type JudgeTest = { stdin: string; expected: string; hidden?: boolean };

export type JudgeProblem = {
  id: string;
  title: string;
  prompt: string;
  inputFormat: string;
  outputFormat: string;
  tests: JudgeTest[];
  starters: Record<JudgeLang, string>;
};

const problems: JudgeProblem[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    prompt:
      "Given an array of integers and a target, return the indices (0-based) of the two numbers that add up to the target. Exactly one solution exists.",
    inputFormat: "Line 1: the array, space-separated. Line 2: the target integer.",
    outputFormat: "The two indices in increasing order, space-separated.",
    tests: [
      { stdin: "2 7 11 15\n9", expected: "0 1" },
      { stdin: "3 2 4\n6", expected: "1 2" },
      { stdin: "3 3\n6", expected: "0 1", hidden: true },
      { stdin: "1 2 3 4 6\n10", expected: "3 4", hidden: true },
    ],
    starters: {
      python: `import sys

def two_sum(nums, target):
    # TODO: return the two indices whose values sum to target.
    return [-1, -1]

def main():
    lines = sys.stdin.read().split("\\n")
    nums = list(map(int, lines[0].split()))
    target = int(lines[1])
    a, b = sorted(two_sum(nums, target))
    print(a, b)

main()
`,
      java: `import java.util.*;

public class Main {
    static int[] twoSum(int[] nums, int target) {
        // TODO: return the two indices whose values sum to target.
        return new int[]{-1, -1};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        int target = Integer.parseInt(sc.nextLine().trim());
        int[] ans = twoSum(nums, target);
        Arrays.sort(ans);
        System.out.println(ans[0] + " " + ans[1]);
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // TODO: return the two indices whose values sum to target.
    return {-1, -1};
}

int main() {
    string line;
    getline(cin, line);
    vector<int> nums; stringstream ss(line);
    int x; while (ss >> x) nums.push_back(x);
    int target; cin >> target;
    vector<int> ans = twoSum(nums, target);
    sort(ans.begin(), ans.end());
    cout << ans[0] << " " << ans[1] << endl;
}
`,
    },
  },
  {
    id: "best-time-stock",
    title: "Best Time to Buy and Sell Stock",
    prompt:
      "Given daily prices, return the maximum profit from buying on one day and selling on a later day. If no profit is possible, return 0.",
    inputFormat: "One line: the prices, space-separated.",
    outputFormat: "A single integer: the maximum profit.",
    tests: [
      { stdin: "7 1 5 3 6 4", expected: "5" },
      { stdin: "7 6 4 3 1", expected: "0" },
      { stdin: "1 2", expected: "1", hidden: true },
      { stdin: "2 4 1", expected: "2", hidden: true },
    ],
    starters: {
      python: `import sys

def max_profit(prices):
    # TODO: return the maximum profit.
    return -1

def main():
    prices = list(map(int, sys.stdin.read().split()))
    print(max_profit(prices))

main()
`,
      java: `import java.util.*;

public class Main {
    static int maxProfit(int[] prices) {
        // TODO: return the maximum profit.
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        while (sc.hasNextInt()) list.add(sc.nextInt());
        int[] prices = list.stream().mapToInt(Integer::intValue).toArray();
        System.out.println(maxProfit(prices));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxProfit(vector<int>& prices) {
    // TODO: return the maximum profit.
    return -1;
}

int main() {
    vector<int> prices; int x;
    while (cin >> x) prices.push_back(x);
    cout << maxProfit(prices) << endl;
}
`,
    },
  },
  {
    id: "kadane",
    title: "Maximum Subarray (Kadane's Algorithm)",
    prompt: "Given an integer array, find the contiguous subarray with the largest sum and return that sum.",
    inputFormat: "One line: the array, space-separated (may include negatives).",
    outputFormat: "A single integer: the largest subarray sum.",
    tests: [
      { stdin: "-2 1 -3 4 -1 2 1 -5 4", expected: "6" },
      { stdin: "1", expected: "1" },
      { stdin: "5 4 -1 7 8", expected: "23", hidden: true },
      { stdin: "-1 -2 -3", expected: "-1", hidden: true },
    ],
    starters: {
      python: `import sys

def max_subarray(nums):
    # TODO: return the largest contiguous subarray sum.
    return 0

def main():
    nums = list(map(int, sys.stdin.read().split()))
    print(max_subarray(nums))

main()
`,
      java: `import java.util.*;

public class Main {
    static int maxSubArray(int[] nums) {
        // TODO: return the largest contiguous subarray sum.
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        while (sc.hasNextInt()) list.add(sc.nextInt());
        int[] nums = list.stream().mapToInt(Integer::intValue).toArray();
        System.out.println(maxSubArray(nums));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxSubArray(vector<int>& nums) {
    // TODO: return the largest contiguous subarray sum.
    return 0;
}

int main() {
    vector<int> nums; int x;
    while (cin >> x) nums.push_back(x);
    cout << maxSubArray(nums) << endl;
}
`,
    },
  },
  {
    id: "contains-duplicate",
    title: "Contains Duplicate",
    prompt: "Return true if any value appears at least twice in the array, otherwise return false.",
    inputFormat: "One line: the array, space-separated.",
    outputFormat: "true or false (lowercase).",
    tests: [
      { stdin: "1 2 3 1", expected: "true" },
      { stdin: "1 2 3 4", expected: "false" },
      { stdin: "1 1 1 3 3 4 3 2 4 2", expected: "true", hidden: true },
    ],
    starters: {
      python: `import sys

def contains_duplicate(nums):
    # TODO: return True if any value repeats.
    return False

def main():
    nums = list(map(int, sys.stdin.read().split()))
    print("true" if contains_duplicate(nums) else "false")

main()
`,
      java: `import java.util.*;

public class Main {
    static boolean containsDuplicate(int[] nums) {
        // TODO: return true if any value repeats.
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        while (sc.hasNextInt()) list.add(sc.nextInt());
        int[] nums = list.stream().mapToInt(Integer::intValue).toArray();
        System.out.println(containsDuplicate(nums) ? "true" : "false");
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool containsDuplicate(vector<int>& nums) {
    // TODO: return true if any value repeats.
    return false;
}

int main() {
    vector<int> nums; int x;
    while (cin >> x) nums.push_back(x);
    cout << (containsDuplicate(nums) ? "true" : "false") << endl;
}
`,
    },
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    prompt:
      "Given a string of brackets ()[]{}, return true if every opening bracket is closed by the same type in the correct order.",
    inputFormat: "One line: the bracket string.",
    outputFormat: "true or false (lowercase).",
    tests: [
      { stdin: "()", expected: "true" },
      { stdin: "()[]{}", expected: "true" },
      { stdin: "(]", expected: "false" },
      { stdin: "([)]", expected: "false", hidden: true },
      { stdin: "{[]}", expected: "true", hidden: true },
    ],
    starters: {
      python: `import sys

def is_valid(s):
    # TODO: return True if the brackets are balanced.
    return False

def main():
    s = sys.stdin.readline().rstrip("\\n")
    print("true" if is_valid(s) else "false")

main()
`,
      java: `import java.util.*;

public class Main {
    static boolean isValid(String s) {
        // TODO: return true if the brackets are balanced.
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(isValid(s) ? "true" : "false");
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isValid(string s) {
    // TODO: return true if the brackets are balanced.
    return false;
}

int main() {
    string s;
    getline(cin, s);
    cout << (isValid(s) ? "true" : "false") << endl;
}
`,
    },
  },
  {
    id: "binary-search",
    title: "Binary Search",
    prompt:
      "Given a sorted array and a target, return the index of the target using binary search, or -1 if it is not present.",
    inputFormat: "Line 1: the sorted array, space-separated. Line 2: the target.",
    outputFormat: "The index of the target, or -1.",
    tests: [
      { stdin: "-1 0 3 5 9 12\n9", expected: "4" },
      { stdin: "-1 0 3 5 9 12\n2", expected: "-1" },
      { stdin: "5\n5", expected: "0", hidden: true },
      { stdin: "2 5\n0", expected: "-1", hidden: true },
    ],
    starters: {
      python: `import sys

def search(nums, target):
    # TODO: return the index of target, or -1.
    return -2

def main():
    lines = sys.stdin.read().split("\\n")
    nums = list(map(int, lines[0].split()))
    target = int(lines[1])
    print(search(nums, target))

main()
`,
      java: `import java.util.*;

public class Main {
    static int search(int[] nums, int target) {
        // TODO: return the index of target, or -1.
        return -2;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        int target = Integer.parseInt(sc.nextLine().trim());
        System.out.println(search(nums, target));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int search(vector<int>& nums, int target) {
    // TODO: return the index of target, or -1.
    return -2;
}

int main() {
    string line;
    getline(cin, line);
    vector<int> nums; stringstream ss(line);
    int x; while (ss >> x) nums.push_back(x);
    int target; cin >> target;
    cout << search(nums, target) << endl;
}
`,
    },
  },
  {
    id: "valid-anagram",
    title: "Valid Anagram",
    prompt: "Given two strings s and t, return true if t is an anagram of s (same letters, same counts).",
    inputFormat: "Line 1: string s. Line 2: string t.",
    outputFormat: "true or false (lowercase).",
    tests: [
      { stdin: "anagram\nnagaram", expected: "true" },
      { stdin: "rat\ncar", expected: "false" },
      { stdin: "a\nab", expected: "false", hidden: true },
      { stdin: "listen\nsilent", expected: "true", hidden: true },
    ],
    starters: {
      python: `import sys

def is_anagram(s, t):
    # TODO: return True if t is an anagram of s.
    return False

def main():
    lines = sys.stdin.read().split("\\n")
    print("true" if is_anagram(lines[0], lines[1]) else "false")

main()
`,
      java: `import java.util.*;

public class Main {
    static boolean isAnagram(String s, String t) {
        // TODO: return true if t is an anagram of s.
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        String t = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(isAnagram(s, t) ? "true" : "false");
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isAnagram(string s, string t) {
    // TODO: return true if t is an anagram of s.
    return false;
}

int main() {
    string s, t;
    getline(cin, s); getline(cin, t);
    cout << (isAnagram(s, t) ? "true" : "false") << endl;
}
`,
    },
  },
  {
    id: "valid-palindrome",
    title: "Valid Palindrome",
    prompt:
      "Return true if the string is a palindrome, considering only letters and digits and ignoring case. Spaces and punctuation are ignored.",
    inputFormat: "One line: the string (may contain spaces and punctuation).",
    outputFormat: "true or false (lowercase).",
    tests: [
      { stdin: "A man, a plan, a canal: Panama", expected: "true" },
      { stdin: "race a car", expected: "false" },
      { stdin: "0P", expected: "false", hidden: true },
      { stdin: "Was it a car or a cat I saw?", expected: "true", hidden: true },
    ],
    starters: {
      python: `import sys

def is_palindrome(s):
    # TODO: return True if s reads the same both ways (letters/digits only, ignore case).
    return False

def main():
    s = sys.stdin.readline().rstrip("\\n")
    print("true" if is_palindrome(s) else "false")

main()
`,
      java: `import java.util.*;

public class Main {
    static boolean isPalindrome(String s) {
        // TODO: return true if s is a palindrome (letters/digits only, ignore case).
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(isPalindrome(s) ? "true" : "false");
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

bool isPalindrome(string s) {
    // TODO: return true if s is a palindrome (letters/digits only, ignore case).
    return false;
}

int main() {
    string s;
    getline(cin, s);
    cout << (isPalindrome(s) ? "true" : "false") << endl;
}
`,
    },
  },
  {
    id: "move-zeroes",
    title: "Move Zeroes",
    prompt: "Move all zeroes to the end of the array while keeping the order of the non-zero numbers. Do it in place.",
    inputFormat: "One line: the array, space-separated.",
    outputFormat: "The resulting array, space-separated.",
    tests: [
      { stdin: "0 1 0 3 12", expected: "1 3 12 0 0" },
      { stdin: "0", expected: "0" },
      { stdin: "1 2 3", expected: "1 2 3", hidden: true },
      { stdin: "4 0 5 0 0 6", expected: "4 5 6 0 0 0", hidden: true },
    ],
    starters: {
      python: `import sys

def move_zeroes(nums):
    # TODO: move zeroes to the end in place (modify nums).
    pass

def main():
    nums = list(map(int, sys.stdin.read().split()))
    move_zeroes(nums)
    print(" ".join(map(str, nums)))

main()
`,
      java: `import java.util.*;

public class Main {
    static void moveZeroes(int[] nums) {
        // TODO: move zeroes to the end in place.
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        while (sc.hasNextInt()) list.add(sc.nextInt());
        int[] nums = list.stream().mapToInt(Integer::intValue).toArray();
        moveZeroes(nums);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < nums.length; i++) { if (i > 0) sb.append(" "); sb.append(nums[i]); }
        System.out.println(sb.toString());
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

void moveZeroes(vector<int>& nums) {
    // TODO: move zeroes to the end in place.
}

int main() {
    vector<int> nums; int x;
    while (cin >> x) nums.push_back(x);
    moveZeroes(nums);
    for (size_t i = 0; i < nums.size(); i++) { if (i) cout << " "; cout << nums[i]; }
    cout << endl;
}
`,
    },
  },
  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    prompt: "You climb 1 or 2 steps at a time. Return the number of distinct ways to reach the top of n stairs.",
    inputFormat: "One line: the integer n (1 to 45).",
    outputFormat: "A single integer: the number of ways.",
    tests: [
      { stdin: "2", expected: "2" },
      { stdin: "3", expected: "3" },
      { stdin: "1", expected: "1", hidden: true },
      { stdin: "10", expected: "89", hidden: true },
    ],
    starters: {
      python: `import sys

def climb_stairs(n):
    # TODO: return the number of distinct ways to climb n stairs.
    return 0

def main():
    n = int(sys.stdin.read().split()[0])
    print(climb_stairs(n))

main()
`,
      java: `import java.util.*;

public class Main {
    static int climbStairs(int n) {
        // TODO: return the number of distinct ways to climb n stairs.
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(climbStairs(sc.nextInt()));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int climbStairs(int n) {
    // TODO: return the number of distinct ways to climb n stairs.
    return 0;
}

int main() {
    int n; cin >> n;
    cout << climbStairs(n) << endl;
}
`,
    },
  },
  {
    id: "reverse-linked-list",
    title: "Reverse a Linked List",
    prompt: "Reverse a singly linked list and return it. The list is given and printed as an array of its values in order.",
    inputFormat: "One line: the list values in order, space-separated (may be empty).",
    outputFormat: "The reversed list values, space-separated.",
    tests: [
      { stdin: "1 2 3 4 5", expected: "5 4 3 2 1" },
      { stdin: "1 2", expected: "2 1" },
      { stdin: "7", expected: "7", hidden: true },
      { stdin: "3 1 4 1 5 9", expected: "9 5 1 4 1 3", hidden: true },
    ],
    starters: {
      python: `import sys

def reverse_list(values):
    # TODO: return the values in reversed order.
    return values

def main():
    values = list(map(int, sys.stdin.read().split()))
    print(" ".join(map(str, reverse_list(values))))

main()
`,
      java: `import java.util.*;

public class Main {
    static int[] reverseList(int[] values) {
        // TODO: return the values in reversed order.
        return values;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        while (sc.hasNextInt()) list.add(sc.nextInt());
        int[] values = list.stream().mapToInt(Integer::intValue).toArray();
        int[] ans = reverseList(values);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < ans.length; i++) { if (i > 0) sb.append(" "); sb.append(ans[i]); }
        System.out.println(sb.toString());
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> reverseList(vector<int>& values) {
    // TODO: return the values in reversed order.
    return values;
}

int main() {
    vector<int> values; int x;
    while (cin >> x) values.push_back(x);
    vector<int> ans = reverseList(values);
    for (size_t i = 0; i < ans.size(); i++) { if (i) cout << " "; cout << ans[i]; }
    cout << endl;
}
`,
    },
  },
  {
    id: "house-robber",
    title: "House Robber",
    prompt: "Each house holds some money, but you can't rob two adjacent houses. Return the maximum money you can rob.",
    inputFormat: "One line: the money in each house, space-separated.",
    outputFormat: "A single integer: the maximum money.",
    tests: [
      { stdin: "1 2 3 1", expected: "4" },
      { stdin: "2 7 9 3 1", expected: "12" },
      { stdin: "5", expected: "5", hidden: true },
      { stdin: "2 1 1 2", expected: "4", hidden: true },
    ],
    starters: {
      python: `import sys

def rob(nums):
    # TODO: return the most money without robbing adjacent houses.
    return -1

def main():
    print(rob(list(map(int, sys.stdin.read().split()))))

main()
`,
      java: `import java.util.*;

public class Main {
    static int rob(int[] nums) {
        // TODO: return the most money without robbing adjacent houses.
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        while (sc.hasNextInt()) list.add(sc.nextInt());
        System.out.println(rob(list.stream().mapToInt(Integer::intValue).toArray()));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int rob(vector<int>& nums) {
    // TODO: return the most money without robbing adjacent houses.
    return -1;
}

int main() {
    vector<int> nums; int x;
    while (cin >> x) nums.push_back(x);
    cout << rob(nums) << endl;
}
`,
    },
  },
  {
    id: "coin-change",
    title: "Coin Change",
    prompt: "Given coin denominations and an amount, return the fewest coins needed to make the amount, or -1 if impossible.",
    inputFormat: "Line 1: the coins, space-separated. Line 2: the amount.",
    outputFormat: "A single integer: the fewest coins, or -1.",
    tests: [
      { stdin: "1 2 5\n11", expected: "3" },
      { stdin: "2\n3", expected: "-1" },
      { stdin: "1\n0", expected: "0", hidden: true },
      { stdin: "1 3 4 5\n7", expected: "2", hidden: true },
    ],
    starters: {
      python: `import sys

def coin_change(coins, amount):
    # TODO: return the fewest coins to make amount, or -1.
    return -2

def main():
    lines = sys.stdin.read().split("\\n")
    coins = list(map(int, lines[0].split()))
    amount = int(lines[1])
    print(coin_change(coins, amount))

main()
`,
      java: `import java.util.*;

public class Main {
    static int coinChange(int[] coins, int amount) {
        // TODO: return the fewest coins to make amount, or -1.
        return -2;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] coins = new int[parts.length];
        for (int i = 0; i < parts.length; i++) coins[i] = Integer.parseInt(parts[i]);
        int amount = Integer.parseInt(sc.nextLine().trim());
        System.out.println(coinChange(coins, amount));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int coinChange(vector<int>& coins, int amount) {
    // TODO: return the fewest coins to make amount, or -1.
    return -2;
}

int main() {
    string line; getline(cin, line);
    vector<int> coins; stringstream ss(line);
    int x; while (ss >> x) coins.push_back(x);
    int amount; cin >> amount;
    cout << coinChange(coins, amount) << endl;
}
`,
    },
  },
  {
    id: "longest-substring",
    title: "Longest Substring Without Repeating Characters",
    prompt: "Return the length of the longest substring of the given string that has no repeating characters.",
    inputFormat: "One line: the string (may contain spaces).",
    outputFormat: "A single integer: the length.",
    tests: [
      { stdin: "abcabcbb", expected: "3" },
      { stdin: "bbbbb", expected: "1" },
      { stdin: "pwwkew", expected: "3", hidden: true },
      { stdin: "abba", expected: "2", hidden: true },
    ],
    starters: {
      python: `import sys

def length_of_longest(s):
    # TODO: return the longest substring length with no repeats.
    return -1

def main():
    s = sys.stdin.readline().rstrip("\\n")
    print(length_of_longest(s))

main()
`,
      java: `import java.util.*;

public class Main {
    static int lengthOfLongest(String s) {
        // TODO: return the longest substring length with no repeats.
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(lengthOfLongest(s));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int lengthOfLongest(string s) {
    // TODO: return the longest substring length with no repeats.
    return -1;
}

int main() {
    string s; getline(cin, s);
    cout << lengthOfLongest(s) << endl;
}
`,
    },
  },
  {
    id: "search-rotated",
    title: "Search in Rotated Sorted Array",
    prompt: "A sorted array was rotated at an unknown point. Return the index of the target, or -1 if it is absent.",
    inputFormat: "Line 1: the rotated array, space-separated. Line 2: the target.",
    outputFormat: "The index of the target, or -1.",
    tests: [
      { stdin: "4 5 6 7 0 1 2\n0", expected: "4" },
      { stdin: "4 5 6 7 0 1 2\n3", expected: "-1" },
      { stdin: "1\n0", expected: "-1", hidden: true },
      { stdin: "5 1 3\n5", expected: "0", hidden: true },
    ],
    starters: {
      python: `import sys

def search(nums, target):
    # TODO: return the index of target in the rotated array, or -1.
    return -2

def main():
    lines = sys.stdin.read().split("\\n")
    nums = list(map(int, lines[0].split()))
    target = int(lines[1])
    print(search(nums, target))

main()
`,
      java: `import java.util.*;

public class Main {
    static int search(int[] nums, int target) {
        // TODO: return the index of target in the rotated array, or -1.
        return -2;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        int target = Integer.parseInt(sc.nextLine().trim());
        System.out.println(search(nums, target));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int search(vector<int>& nums, int target) {
    // TODO: return the index of target in the rotated array, or -1.
    return -2;
}

int main() {
    string line; getline(cin, line);
    vector<int> nums; stringstream ss(line);
    int x; while (ss >> x) nums.push_back(x);
    int target; cin >> target;
    cout << search(nums, target) << endl;
}
`,
    },
  },
  {
    id: "min-size-subarray",
    title: "Minimum Size Subarray Sum",
    prompt:
      "Given a target and an array of positive integers, return the length of the shortest contiguous subarray whose sum is at least the target, or 0 if none exists.",
    inputFormat: "Line 1: the target. Line 2: the array, space-separated.",
    outputFormat: "A single integer: the shortest length, or 0.",
    tests: [
      { stdin: "7\n2 3 1 2 4 3", expected: "2" },
      { stdin: "4\n1 4 4", expected: "1" },
      { stdin: "11\n1 1 1 1 1 1 1 1", expected: "0", hidden: true },
      { stdin: "15\n1 2 3 4 5", expected: "5", hidden: true },
    ],
    starters: {
      python: `import sys

def min_subarray_len(target, nums):
    # TODO: return the shortest subarray length with sum >= target, or 0.
    return -1

def main():
    lines = sys.stdin.read().split("\\n")
    target = int(lines[0])
    nums = list(map(int, lines[1].split()))
    print(min_subarray_len(target, nums))

main()
`,
      java: `import java.util.*;

public class Main {
    static int minSubArrayLen(int target, int[] nums) {
        // TODO: return the shortest subarray length with sum >= target, or 0.
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int target = Integer.parseInt(sc.nextLine().trim());
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);
        System.out.println(minSubArrayLen(target, nums));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int minSubArrayLen(int target, vector<int>& nums) {
    // TODO: return the shortest subarray length with sum >= target, or 0.
    return -1;
}

int main() {
    int target; cin >> target; cin.ignore();
    string line; getline(cin, line);
    vector<int> nums; stringstream ss(line);
    int x; while (ss >> x) nums.push_back(x);
    cout << minSubArrayLen(target, nums) << endl;
}
`,
    },
  },
  {
    id: "container-water",
    title: "Container With Most Water",
    prompt:
      "Each number is the height of a vertical line. Pick two lines that, with the x-axis, hold the most water. Return that maximum area.",
    inputFormat: "One line: the heights, space-separated.",
    outputFormat: "A single integer: the maximum area.",
    tests: [
      { stdin: "1 8 6 2 5 4 8 3 7", expected: "49" },
      { stdin: "1 1", expected: "1" },
      { stdin: "4 3 2 1 4", expected: "16", hidden: true },
      { stdin: "1 2 1", expected: "2", hidden: true },
    ],
    starters: {
      python: `import sys

def max_area(height):
    # TODO: return the maximum water area between two lines.
    return -1

def main():
    print(max_area(list(map(int, sys.stdin.read().split()))))

main()
`,
      java: `import java.util.*;

public class Main {
    static int maxArea(int[] height) {
        // TODO: return the maximum water area between two lines.
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Integer> list = new ArrayList<>();
        while (sc.hasNextInt()) list.add(sc.nextInt());
        System.out.println(maxArea(list.stream().mapToInt(Integer::intValue).toArray()));
    }
}
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int maxArea(vector<int>& height) {
    // TODO: return the maximum water area between two lines.
    return -1;
}

int main() {
    vector<int> h; int x;
    while (cin >> x) h.push_back(x);
    cout << maxArea(h) << endl;
}
`,
    },
  },
];

export const judgeProblems: JudgeProblem[] = problems;

export function getJudgeProblem(id: string): JudgeProblem | undefined {
  return problems.find((p) => p.id === id);
}

export const hasJudge = (id: string) => problems.some((p) => p.id === id);

// Safety net: the lightweight judgeIds list must match the actual problems.
import { judgeIds } from "./judgeIds";
if (process.env.NODE_ENV !== "production") {
  const actual = new Set(problems.map((p) => p.id));
  const listed = new Set(judgeIds);
  if (actual.size !== listed.size || [...actual].some((id) => !listed.has(id))) {
    console.warn("[dsaJudge] judgeIds.ts is out of sync with judgeProblems.");
  }
}
