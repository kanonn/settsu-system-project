import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Breadcrumbs,
  Link,
  IconButton,
  Snackbar,
  Alert,
  Skeleton,
  Divider
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Save as SaveIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';
import { userApi } from '../api';

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    status: 'active',
    address: '',
    employeeId: '',
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  // 部门选项
  const departments = [
    '技术部',
    '市场部',
    '销售部',
    '财务部',
    '人事部',
    '运营部'
  ];

  // 职位选项
  const positions = [
    '实习生',
    '初级工程师',
    '中级工程师',
    '高级工程师',
    '技术专家',
    '经理',
    '总监'
  ];

  useEffect(() => {
    if (isEdit) {
      fetchUser();
    }
  }, [id]);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const response = await userApi.getOne(id);
      if (response.data?.data) {
        setFormData(response.data.data);
      }
    } catch (error) {
      console.error('获取用户详情失败:', error);
      // 使用模拟数据
      setFormData({
        id: parseInt(id),
        name: '张三',
        email: 'zhangsan@example.com',
        phone: '13800138001',
        department: '技术部',
        position: '高级工程师',
        status: 'active',
        address: '北京市朝阳区建国路88号',
        employeeId: 'EMP001',
        description: '负责公司核心系统的开发与维护工作。'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // 清除对应字段的错误
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name?.trim()) {
      newErrors.name = '请输入姓名';
    }

    if (!formData.email?.trim()) {
      newErrors.email = '请输入邮箱';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }

    if (!formData.phone?.trim()) {
      newErrors.phone = '请输入电话';
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = '请输入有效的手机号码';
    }

    if (!formData.department) {
      newErrors.department = '请选择部门';
    }

    if (!formData.position) {
      newErrors.position = '请选择职位';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      setSaving(true);

      if (isEdit) {
        await userApi.update(id, formData);
        setSnackbar({
          open: true,
          message: '用户更新成功',
          severity: 'success'
        });
      } else {
        await userApi.create(formData);
        setSnackbar({
          open: true,
          message: '用户创建成功',
          severity: 'success'
        });
      }

      // 延迟跳转，让用户看到成功消息
      setTimeout(() => {
        navigate('/users');
      }, 1500);
    } catch (error) {
      console.error('保存失败:', error);
      setSnackbar({
        open: true,
        message: '保存失败，请重试',
        severity: 'error'
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box>
        <Skeleton variant="text" width={200} height={40} sx={{ mb: 3 }} />
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Grid container spacing={3}>
              {Array.from({ length: 6 }).map((_, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Skeleton variant="rectangular" height={56} sx={{ borderRadius: 2 }} />
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box>
      {/* 面包屑导航 */}
      <Breadcrumbs sx={{ mb: 2 }}>
        <Link
          component="button"
          variant="body2"
          onClick={() => navigate('/users')}
          sx={{ textDecoration: 'none', cursor: 'pointer' }}
        >
          用户管理
        </Link>
        <Typography variant="body2" color="text.primary">
          {isEdit ? '编辑用户' : '新建用户'}
        </Typography>
      </Breadcrumbs>

      {/* 页面标题 */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <IconButton onClick={() => navigate('/users')}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          {isEdit ? '编辑用户' : '新建用户'}
        </Typography>
      </Box>

      {/* 表单卡片 */}
      <Card>
        <CardContent sx={{ p: 4 }}>
          <form onSubmit={handleSubmit}>
            {/* 基本信息 */}
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              基本信息
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="姓名"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="员工编号"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                  placeholder="如：EMP001"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="邮箱"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="电话"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  error={Boolean(errors.phone)}
                  helperText={errors.phone}
                  required
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 4 }} />

            {/* 工作信息 */}
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              工作信息
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={Boolean(errors.department)} required>
                  <InputLabel>部门</InputLabel>
                  <Select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    label="部门"
                  >
                    {departments.map((dept) => (
                      <MenuItem key={dept} value={dept}>
                        {dept}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.department && (
                    <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 2 }}>
                      {errors.department}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={Boolean(errors.position)} required>
                  <InputLabel>职位</InputLabel>
                  <Select
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    label="职位"
                  >
                    {positions.map((pos) => (
                      <MenuItem key={pos} value={pos}>
                        {pos}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.position && (
                    <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 2 }}>
                      {errors.position}
                    </Typography>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>状态</InputLabel>
                  <Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    label="状态"
                  >
                    <MenuItem value="active">活跃</MenuItem>
                    <MenuItem value="inactive">停用</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="地址"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="请输入地址"
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="个人简介"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  multiline
                  rows={4}
                  placeholder="请输入个人简介..."
                />
              </Grid>
            </Grid>

            {/* 操作按钮 */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4 }}>
              <Button
                variant="outlined"
                startIcon={<CancelIcon />}
                onClick={() => navigate('/users')}
                disabled={saving}
              >
                取消
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={saving}
                sx={{
                  px: 4,
                  background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)'
                }}
              >
                {saving ? '保存中...' : '保存'}
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>

      {/* 提示消息 */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default UserEdit;
