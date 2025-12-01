package com.example.demo.service;

import com.example.demo.model.User;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final Map<Long, User> userDatabase = new ConcurrentHashMap<>();
    private final AtomicLong idCounter = new AtomicLong(1);
    private final DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

    // 初始化测试数据
    @PostConstruct
    public void init() {
        String[] names = {"张三", "李四", "王五", "赵六", "钱七", "孙八", "周九", "吴十", 
                          "郑十一", "王十二", "冯十三", "陈十四", "楚十五", "魏十六"};
        String[] departments = {"技术部", "市场部", "销售部", "财务部", "人事部", "运营部"};
        String[] positions = {"初级工程师", "中级工程师", "高级工程师", "技术专家", "经理", "总监"};
        String[] statuses = {"active", "active", "active", "active", "inactive"};

        Random random = new Random();

        for (int i = 0; i < names.length; i++) {
            Long id = idCounter.getAndIncrement();
            User user = new User();
            user.setId(id);
            user.setName(names[i]);
            user.setEmail(getPinyin(names[i]) + "@example.com");
            user.setPhone("138" + String.format("%08d", random.nextInt(100000000)));
            user.setDepartment(departments[random.nextInt(departments.length)]);
            user.setPosition(positions[random.nextInt(positions.length)]);
            user.setStatus(statuses[random.nextInt(statuses.length)]);
            user.setAddress("北京市朝阳区建国路" + (random.nextInt(200) + 1) + "号");
            user.setEmployeeId("EMP" + String.format("%03d", id));
            user.setDescription("这是" + names[i] + "的个人简介，负责" + user.getDepartment() + "的相关工作。");
            user.setCreateTime(LocalDate.now().minusDays(random.nextInt(365)).format(formatter));
            user.setJoinDate(LocalDate.now().minusDays(random.nextInt(730) + 30).format(formatter));
            
            userDatabase.put(id, user);
        }
    }

    // 简单的拼音转换（实际项目可以用pinyin4j库）
    private String getPinyin(String name) {
        Map<String, String> pinyinMap = new HashMap<>();
        pinyinMap.put("张三", "zhangsan");
        pinyinMap.put("李四", "lisi");
        pinyinMap.put("王五", "wangwu");
        pinyinMap.put("赵六", "zhaoliu");
        pinyinMap.put("钱七", "qianqi");
        pinyinMap.put("孙八", "sunba");
        pinyinMap.put("周九", "zhoujiu");
        pinyinMap.put("吴十", "wushi");
        pinyinMap.put("郑十一", "zhengshiyi");
        pinyinMap.put("王十二", "wangshier");
        pinyinMap.put("冯十三", "fengshisan");
        pinyinMap.put("陈十四", "chenshisi");
        pinyinMap.put("楚十五", "chushiwu");
        pinyinMap.put("魏十六", "weishiliu");
        return pinyinMap.getOrDefault(name, "user" + System.currentTimeMillis());
    }

    // 获取用户列表（支持分页和搜索）
    public Map<String, Object> getUsers(int page, int pageSize, String search) {
        List<User> allUsers = new ArrayList<>(userDatabase.values());
        
        // 搜索过滤
        if (search != null && !search.trim().isEmpty()) {
            String searchLower = search.toLowerCase();
            allUsers = allUsers.stream()
                    .filter(u -> (u.getName() != null && u.getName().toLowerCase().contains(searchLower)) ||
                                 (u.getEmail() != null && u.getEmail().toLowerCase().contains(searchLower)) ||
                                 (u.getDepartment() != null && u.getDepartment().toLowerCase().contains(searchLower)) ||
                                 (u.getPhone() != null && u.getPhone().contains(search)))
                    .collect(Collectors.toList());
        }

        // 按ID倒序排列
        allUsers.sort((a, b) -> Long.compare(b.getId(), a.getId()));

        int total = allUsers.size();
        int start = (page - 1) * pageSize;
        int end = Math.min(start + pageSize, total);

        List<User> pageData = start < total ? allUsers.subList(start, end) : new ArrayList<>();

        Map<String, Object> result = new HashMap<>();
        result.put("data", pageData);
        result.put("total", total);
        result.put("page", page);
        result.put("pageSize", pageSize);

        return result;
    }

    // 获取单个用户
    public User getUser(Long id) {
        return userDatabase.get(id);
    }

    // 创建用户
    public User createUser(User user) {
        Long id = idCounter.getAndIncrement();
        user.setId(id);
        if (user.getCreateTime() == null) {
            user.setCreateTime(LocalDate.now().format(formatter));
        }
        if (user.getEmployeeId() == null) {
            user.setEmployeeId("EMP" + String.format("%03d", id));
        }
        if (user.getStatus() == null) {
            user.setStatus("active");
        }
        userDatabase.put(id, user);
        return user;
    }

    // 更新用户
    public User updateUser(Long id, User updatedUser) {
        User existingUser = userDatabase.get(id);
        if (existingUser != null) {
            existingUser.setName(updatedUser.getName());
            existingUser.setEmail(updatedUser.getEmail());
            existingUser.setPhone(updatedUser.getPhone());
            existingUser.setDepartment(updatedUser.getDepartment());
            existingUser.setPosition(updatedUser.getPosition());
            existingUser.setStatus(updatedUser.getStatus());
            existingUser.setAddress(updatedUser.getAddress());
            existingUser.setDescription(updatedUser.getDescription());
            if (updatedUser.getEmployeeId() != null) {
                existingUser.setEmployeeId(updatedUser.getEmployeeId());
            }
            return existingUser;
        }
        return null;
    }

    // 删除用户
    public boolean deleteUser(Long id) {
        return userDatabase.remove(id) != null;
    }

    // 批量删除用户
    public int deleteUsers(List<Long> ids) {
        int count = 0;
        for (Long id : ids) {
            if (userDatabase.remove(id) != null) {
                count++;
            }
        }
        return count;
    }

    // 获取统计数据
    public Map<String, Object> getStats() {
        Collection<User> users = userDatabase.values();
        
        long totalUsers = users.size();
        long activeUsers = users.stream().filter(u -> "active".equals(u.getStatus())).count();
        
        // 模拟新增用户（最近30天）
        long newUsers = Math.min(totalUsers, 5);
        
        // 模拟待审核
        long pendingUsers = 3;

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", totalUsers);
        stats.put("activeUsers", activeUsers);
        stats.put("newUsers", newUsers);
        stats.put("pendingUsers", pendingUsers);

        return stats;
    }
}
