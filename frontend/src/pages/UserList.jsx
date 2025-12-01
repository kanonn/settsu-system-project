import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
  Alert,
  Tooltip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Avatar
} from '@mui/material';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  MoreVert as MoreVertIcon,
  Refresh as RefreshIcon,
  FileDownload as ExportIcon
} from '@mui/icons-material';
import { userApi } from '../api';

const UserList = () => {
  const navigate = useNavigate();

  // 状态管理
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalRows, setTotalRows] = useState(0);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10
  });
  const [selectedIds, setSelectedIds] = useState([]);
  const [searchText, setSearchText] = useState('');

  // 删除对话框
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    type: 'single', // 'single' | 'batch'
    userId: null
  });

  // 操作菜单
  const [actionMenu, setActionMenu] = useState({
    anchorEl: null,
    user: null
  });

  // 提示消息
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  // 加载数据
  useEffect(() => {
    fetchUsers();
  }, [paginationModel, searchText]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userApi.getList({
        page: paginationModel.page + 1,
        pageSize: paginationModel.pageSize,
        search: searchText
      });

      if (response.data) {
        setUsers(response.data.data || []);
        setTotalRows(response.data.total || 0);
      }
    } catch (error) {
      console.error('获取用户列表失败:', error);
      showMessage('获取用户列表失败', 'error');
      // 使用模拟数据
      setUsers([
        { id: 1, name: '张三', email: 'zhangsan@example.com', phone: '13800138001', department: '技术部', position: '高级工程师', status: 'active', createTime: '2024-01-15' },
        { id: 2, name: '李四', email: 'lisi@example.com', phone: '13800138002', department: '市场部', position: '市场经理', status: 'active', createTime: '2024-01-16' },
        { id: 3, name: '王五', email: 'wangwu@example.com', phone: '13800138003', department: '销售部', position: '销售主管', status: 'inactive', createTime: '2024-01-17' },
        { id: 4, name: '赵六', email: 'zhaoliu@example.com', phone: '13800138004', department: '财务部', position: '财务专员', status: 'active', createTime: '2024-01-18' },
        { id: 5, name: '钱七', email: 'qianqi@example.com', phone: '13800138005', department: '人事部', position: '人事专员', status: 'active', createTime: '2024-01-19' }
      ]);
      setTotalRows(5);
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  // 表格列定义
  const columns = [
    {
      field: 'name',
      headerName: '姓名',
      width: 150,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem' }}>
            {params.value?.charAt(0) || 'U'}
          </Avatar>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {params.value}
          </Typography>
        </Box>
      )
    },
    {
      field: 'email',
      headerName: '邮箱',
      width: 200
    },
    {
      field: 'phone',
      headerName: '电话',
      width: 140
    },
    {
      field: 'department',
      headerName: '部门',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          variant="outlined"
          sx={{ borderRadius: 1 }}
        />
      )
    },
    {
      field: 'position',
      headerName: '职位',
      width: 130
    },
    {
      field: 'status',
      headerName: '状态',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value === 'active' ? '活跃' : '停用'}
          color={params.value === 'active' ? 'success' : 'error'}
          size="small"
          sx={{ minWidth: 60 }}
        />
      )
    },
    {
      field: 'createTime',
      headerName: '创建时间',
      width: 120
    },
    {
      field: 'actions',
      headerName: '操作',
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Tooltip title="查看详情">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/users/${params.row.id}`);
              }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="编辑">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/users/${params.row.id}/edit`);
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="更多">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setActionMenu({ anchorEl: e.currentTarget, user: params.row });
              }}
            >
              <MoreVertIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ];

  // 处理单个删除
  const handleDelete = (userId) => {
    setDeleteDialog({ open: true, type: 'single', userId });
    setActionMenu({ anchorEl: null, user: null });
  };

  // 处理批量删除
  const handleBatchDelete = () => {
    if (selectedIds.length === 0) {
      showMessage('请先选择要删除的用户', 'warning');
      return;
    }
    setDeleteDialog({ open: true, type: 'batch', userId: null });
  };

  // 确认删除
  const confirmDelete = async () => {
    try {
      if (deleteDialog.type === 'single') {
        await userApi.delete(deleteDialog.userId);
        showMessage('删除成功');
      } else {
        await userApi.deleteMany(selectedIds);
        showMessage(`成功删除 ${selectedIds.length} 条记录`);
        setSelectedIds([]);
      }
      fetchUsers();
    } catch (error) {
      console.error('删除失败:', error);
      showMessage('删除失败', 'error');
    } finally {
      setDeleteDialog({ open: false, type: 'single', userId: null });
    }
  };

  // 搜索防抖
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    setPaginationModel(prev => ({ ...prev, page: 0 }));
  };

  return (
    <Box>
      {/* 页面标题 */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            用户管理
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            管理系统用户，支持批量操作
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/users/create')}
          sx={{
            px: 3,
            background: 'linear-gradient(135deg, #1890ff 0%, #096dd9 100%)'
          }}
        >
          新建用户
        </Button>
      </Box>

      {/* 主卡片 */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          {/* 工具栏 */}
          <Box
            sx={{
              p: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #f0f0f0'
            }}
          >
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <TextField
                size="small"
                placeholder="搜索用户..."
                value={searchText}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  )
                }}
                sx={{ width: 280 }}
              />

              {selectedIds.length > 0 && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    已选择 {selectedIds.length} 项
                  </Typography>
                  <Button
                    size="small"
                    color="error"
                    variant="outlined"
                    startIcon={<DeleteIcon />}
                    onClick={handleBatchDelete}
                  >
                    批量删除
                  </Button>
                </Box>
              )}
            </Box>

            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title="刷新">
                <IconButton onClick={fetchUsers}>
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="导出">
                <IconButton>
                  <ExportIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* 数据表格 */}
          <Box sx={{ width: '100%' }}>
            <DataGrid
              rows={users}
              columns={columns}
              rowCount={totalRows}
              loading={loading}
              pageSizeOptions={[5, 10, 20, 50]}
              paginationModel={paginationModel}
              paginationMode="server"
              onPaginationModelChange={setPaginationModel}
              checkboxSelection
              disableRowSelectionOnClick
              rowSelectionModel={selectedIds}
              onRowSelectionModelChange={(newSelection) => {
                setSelectedIds(newSelection);
              }}
              onRowClick={(params) => {
                navigate(`/users/${params.row.id}`);
              }}
              autoHeight
              sx={{
                border: 'none',
                '& .MuiDataGrid-cell': {
                  borderBottom: '1px solid #f0f0f0'
                },
                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor: '#fafafa',
                  borderBottom: '1px solid #f0f0f0'
                },
                '& .MuiDataGrid-row': {
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.02)'
                  }
                },
                '& .MuiDataGrid-footerContainer': {
                  borderTop: '1px solid #f0f0f0'
                }
              }}
              localeText={{
                noRowsLabel: '暂无数据',
                footerRowSelected: (count) => `已选择 ${count} 行`,
                MuiTablePagination: {
                  labelRowsPerPage: '每页行数:',
                  labelDisplayedRows: ({ from, to, count }) =>
                    `${from}-${to} 共 ${count !== -1 ? count : `超过 ${to}`}`
                }
              }}
            />
          </Box>
        </CardContent>
      </Card>

      {/* 操作菜单 */}
      <Menu
        anchorEl={actionMenu.anchorEl}
        open={Boolean(actionMenu.anchorEl)}
        onClose={() => setActionMenu({ anchorEl: null, user: null })}
        PaperProps={{
          sx: {
            minWidth: 160,
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
          }
        }}
      >
        <MenuItem onClick={() => {
          navigate(`/users/${actionMenu.user?.id}`);
          setActionMenu({ anchorEl: null, user: null });
        }}>
          <ListItemIcon>
            <VisibilityIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>查看详情</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => {
          navigate(`/users/${actionMenu.user?.id}/edit`);
          setActionMenu({ anchorEl: null, user: null });
        }}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>编辑</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => handleDelete(actionMenu.user?.id)}
          sx={{ color: 'error.main' }}
        >
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>删除</ListItemText>
        </MenuItem>
      </Menu>

      {/* 删除确认对话框 */}
      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, type: 'single', userId: null })}
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ fontWeight: 600 }}>
          确认删除
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {deleteDialog.type === 'single'
              ? '确定要删除这个用户吗？此操作无法撤销。'
              : `确定要删除选中的 ${selectedIds.length} 个用户吗？此操作无法撤销。`}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button
            onClick={() => setDeleteDialog({ open: false, type: 'single', userId: null })}
          >
            取消
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={confirmDelete}
          >
            确认删除
          </Button>
        </DialogActions>
      </Dialog>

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

export default UserList;
