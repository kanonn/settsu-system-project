package com.example.refinebackend.service;

import com.example.refinebackend.model.User;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final Map<Long, User> userStorage = new ConcurrentHashMap<>();
    private final AtomicLong idCounter = new AtomicLong(1);
    private final DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    // 构造函数，初始化一些测试数据
    public UserService() {
        initTestData();
    }

    private void initTestData() {
        String[] names = {"张三", "李四", "王五", "赵六", "钱七", "孙八", "周九", "吴十", 
                          "郑十一", "王十二", "冯十三", "陈十四", "褚十五"};
        String[] departments = {"技术部", "市场部", "销售部", "人事部", "财务部"};
        String[] roles = {"管理员", "普通用户", "访客"};
        String[] statuses = {"活跃", "禁用"};

        for (int i = 0; i < names.length; i++) {
            User user = new User();
            user.setId(idCounter.getAndIncrement());
            user.setName(names[i]);
            user.setEmail(names[i].toLowerCase() + "@example.com");
            user.setPhone("138" + String.format("%08d", (int)(Math.random() * 100000000)));
            user.setDepartment(departments[i % departments.length]);
            user.setRole(roles[i % roles.length]);
            user.setStatus(statuses[i % 2]);
            user.setCreatedAt(LocalDateTime.now().minusDays(i).format(formatter));
            userStorage.put(user.getId(), user);
        }
    }

    // 获取所有用户（支持分页和排序）
    public List<User> findAll(int page, int size, String sortField, String sortOrder) {
        List<User> allUsers = new ArrayList<>(userStorage.values());
        
        // 排序
        if (sortField != null && !sortField.isEmpty()) {
            Comparator<User> comparator = getComparator(sortField);
            if ("desc".equalsIgnoreCase(sortOrder)) {
                comparator = comparator.reversed();
            }
            allUsers.sort(comparator);
        } else {
            // 默认按ID排序
            allUsers.sort(Comparator.comparing(User::getId));
        }

        // 分页
        int start = page * size;
        int end = Math.min(start + size, allUsers.size());
        
        if (start >= allUsers.size()) {
            return new ArrayList<>();
        }
        
        return allUsers.subList(start, end);
    }

    private Comparator<User> getComparator(String field) {
        switch (field) {
            case "name":
                return Comparator.comparing(User::getName, Comparator.nullsLast(String::compareTo));
            case "email":
                return Comparator.comparing(User::getEmail, Comparator.nullsLast(String::compareTo));
            case "department":
                return Comparator.comparing(User::getDepartment, Comparator.nullsLast(String::compareTo));
            case "role":
                return Comparator.comparing(User::getRole, Comparator.nullsLast(String::compareTo));
            case "status":
                return Comparator.comparing(User::getStatus, Comparator.nullsLast(String::compareTo));
            case "createdAt":
                return Comparator.comparing(User::getCreatedAt, Comparator.nullsLast(String::compareTo));
            default:
                return Comparator.comparing(User::getId);
        }
    }

    // 获取总数
    public long count() {
        return userStorage.size();
    }

    // 根据ID获取用户
    public Optional<User> findById(Long id) {
        return Optional.ofNullable(userStorage.get(id));
    }

    // 创建用户
    public User create(User user) {
        user.setId(idCounter.getAndIncrement());
        user.setCreatedAt(LocalDateTime.now().format(formatter));
        userStorage.put(user.getId(), user);
        return user;
    }

    // 更新用户
    public Optional<User> update(Long id, User user) {
        if (userStorage.containsKey(id)) {
            user.setId(id);
            // 保留原来的创建时间
            User existingUser = userStorage.get(id);
            if (user.getCreatedAt() == null) {
                user.setCreatedAt(existingUser.getCreatedAt());
            }
            userStorage.put(id, user);
            return Optional.of(user);
        }
        return Optional.empty();
    }

    // 删除用户
    public boolean delete(Long id) {
        return userStorage.remove(id) != null;
    }

    // 批量删除用户
    public int deleteMany(List<Long> ids) {
        int deleted = 0;
        for (Long id : ids) {
            if (userStorage.remove(id) != null) {
                deleted++;
            }
        }
        return deleted;
    }
}
