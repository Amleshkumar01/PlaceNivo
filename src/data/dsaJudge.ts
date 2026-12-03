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
];

export const judgeProblems: JudgeProblem[] = problems;

export function getJudgeProblem(id: string): JudgeProblem | undefined {
  return problems.find((p) => p.id === id);
}

export const hasJudge = (id: string) => problems.some((p) => p.id === id);
