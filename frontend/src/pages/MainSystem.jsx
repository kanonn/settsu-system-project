import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Select,
  MenuItem,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  Divider,
  Grid
} from '@mui/material';

const MainSystem = () => {
  // 左侧搜索条件的状态
  const [displayTarget, setDisplayTarget] = useState('all');
  const [displayRange, setDisplayRange] = useState('self');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [displayType, setDisplayType] = useState('settsu_no');
  const [displayCount, setDisplayCount] = useState('50');

  // 表格数据（示例）
  const [tableData] = useState([
    { id: 1, settsuNo: 'ST-2024-001', check: false, status: '未受付', te: '○', blank: '', data: '有', zu: '○', tenpu: '有', dai: '', tantosha: '山田太郎', kenmei: '試作品A設計変更', setsu: '技', sekkei: '佐藤花子', tel: '1234', gen: '' },
    { id: 2, settsuNo: 'ST-2024-002', check: false, status: '作成中', te: '', blank: '', data: '有', zu: '', tenpu: '', dai: '大', tantosha: '鈴木一郎', kenmei: '新規部品試作依頼', setsu: '製', sekkei: '田中次郎', tel: '5678', gen: '○' },
    { id: 3, settsuNo: 'ST-2024-003', check: false, status: '配信済', te: '○', blank: '', data: '', zu: '○', tenpu: '有', dai: '', tantosha: '高橋三郎', kenmei: '材料変更検討', setsu: '技', sekkei: '伊藤美咲', tel: '9012', gen: '' },
    { id: 4, settsuNo: 'ST-2024-004', check: false, status: '再送済', te: '', blank: '', data: '有', zu: '', tenpu: '', dai: '', tantosha: '渡辺四郎', kenmei: '量産移行準備', setsu: '製', sekkei: '小林健太', tel: '3456', gen: '○' },
    { id: 5, settsuNo: 'ST-2024-005', check: false, status: '未受付', te: '○', blank: '', data: '有', zu: '○', tenpu: '有', dai: '大', tantosha: '中村五郎', kenmei: '品質改善対応', setsu: '技', sekkei: '加藤裕子', tel: '7890', gen: '' },
  ]);

  const totalCount = tableData.length;

  // 按钮样式 - 日式业务系统风格
  const buttonStyle = {
    minWidth: 80,
    height: 32,
    fontSize: '0.8125rem',
    backgroundColor: '#e8e8e8',
    color: '#333',
    border: '1px solid #999',
    borderRadius: 1,
    boxShadow: '1px 1px 2px rgba(0,0,0,0.2)',
    '&:hover': {
      backgroundColor: '#d8d8d8',
    },
    textTransform: 'none',
  };

  const primaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#4a90d9',
    color: '#fff',
    '&:hover': {
      backgroundColor: '#3a80c9',
    },
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, p: 2, backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      {/* 左侧 - 処理メニュー */}
      <Card sx={{ width: 280, flexShrink: 0, borderRadius: 1 }}>
        <CardContent sx={{ p: 2 }}>
          {/* 标题 */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              mb: 2,
              pb: 1,
              borderBottom: '2px solid #1976d2',
              fontSize: '1rem'
            }}
          >
            処理メニュー
          </Typography>

          {/* 基本信息 */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ mb: 0.5, color: '#666' }}>
              手配部署コード：<strong>V2</strong>
            </Typography>
            <Typography variant="body2" sx={{ color: '#666' }}>
              N職番：<strong>FJT01772</strong>
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* 表示対象 */}
          <FormControl component="fieldset" sx={{ mb: 2, width: '100%' }}>
            <FormLabel
              component="legend"
              sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#333', mb: 1 }}
            >
              表示対象
            </FormLabel>
            <RadioGroup
              value={displayTarget}
              onChange={(e) => setDisplayTarget(e.target.value)}
              sx={{ pl: 1 }}
            >
              <FormControlLabel
                value="all"
                control={<Radio size="small" />}
                label="全て表示"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
              <FormControlLabel
                value="not_received"
                control={<Radio size="small" />}
                label="未受付"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
              <FormControlLabel
                value="creating"
                control={<Radio size="small" />}
                label="作成中"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
              <FormControlLabel
                value="delivered"
                control={<Radio size="small" />}
                label="配信済"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
              <FormControlLabel
                value="resent"
                control={<Radio size="small" />}
                label="再送済"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
            </RadioGroup>
          </FormControl>

          <Divider sx={{ my: 2 }} />

          {/* 表示範囲 */}
          <FormControl component="fieldset" sx={{ mb: 2, width: '100%' }}>
            <FormLabel
              component="legend"
              sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#333', mb: 1 }}
            >
              表示範囲
            </FormLabel>
            <RadioGroup
              value={displayRange}
              onChange={(e) => setDisplayRange(e.target.value)}
              sx={{ pl: 1 }}
            >
              <FormControlLabel
                value="self"
                control={<Radio size="small" />}
                label="自担当分"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
              <FormControlLabel
                value="department"
                control={<Radio size="small" />}
                label="課内全て"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
              <FormControlLabel
                value="all_range"
                control={<Radio size="small" />}
                label="全て"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
            </RadioGroup>
          </FormControl>

          <Divider sx={{ my: 2 }} />

          {/* 日付検索 */}
          <Box sx={{ mb: 2 }}>
            <Typography
              variant="body2"
              sx={{ fontWeight: 600, color: '#333', mb: 1, fontSize: '0.875rem' }}
            >
              日付検索（YYYY/MM/DD）
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TextField
                size="small"
                placeholder="YYYY/MM/DD"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                sx={{
                  flex: 1,
                  '& .MuiInputBase-input': { fontSize: '0.75rem', py: 0.75 }
                }}
              />
              <Typography variant="body2">～</Typography>
              <TextField
                size="small"
                placeholder="YYYY/MM/DD"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                sx={{
                  flex: 1,
                  '& .MuiInputBase-input': { fontSize: '0.75rem', py: 0.75 }
                }}
              />
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* 表示 下拉框 */}
          <FormControl fullWidth size="small" sx={{ mb: 2 }}>
            <InputLabel sx={{ fontSize: '0.875rem' }}>表示</InputLabel>
            <Select
              value={displayType}
              label="表示"
              onChange={(e) => setDisplayType(e.target.value)}
              sx={{ fontSize: '0.8125rem' }}
            >
              <MenuItem value="settsu_no">設通No</MenuItem>
            </Select>
          </FormControl>

          <Divider sx={{ my: 2 }} />

          {/* 表示件数 */}
          <FormControl component="fieldset" sx={{ mb: 2, width: '100%' }}>
            <FormLabel
              component="legend"
              sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#333', mb: 1 }}
            >
              表示件数
            </FormLabel>
            <RadioGroup
              row
              value={displayCount}
              onChange={(e) => setDisplayCount(e.target.value)}
              sx={{ pl: 1 }}
            >
              <FormControlLabel
                value="50"
                control={<Radio size="small" />}
                label="50件"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
              <FormControlLabel
                value="100"
                control={<Radio size="small" />}
                label="100件"
                sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.8125rem' } }}
              />
            </RadioGroup>
          </FormControl>

          {/* 表示更新ボタン */}
          <Button
            fullWidth
            variant="contained"
            sx={primaryButtonStyle}
          >
            表示更新
          </Button>
        </CardContent>
      </Card>

      {/* 右侧 - 主内容区 */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {/* 标题栏 */}
        <Card sx={{ borderRadius: 1 }}>
          <CardContent sx={{ py: 1.5, px: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1976d2' }}>
              試作設通電子化システム
            </Typography>
            <Button variant="outlined" size="small" sx={{ borderRadius: 1 }}>
              Q&A
            </Button>
          </CardContent>
        </Card>

        {/* 操作按钮区域 */}
        <Card sx={{ borderRadius: 1 }}>
          <CardContent sx={{ py: 1.5, px: 2 }}>
            {/* 第一行按钮 */}
            <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
              <Button sx={buttonStyle}>受付</Button>
              <Button sx={buttonStyle}>手配起動</Button>
              <Button sx={buttonStyle}>2次配伝</Button>
              <Button sx={buttonStyle}>作業指示</Button>
              <Button sx={buttonStyle}>配信</Button>
              <Button sx={buttonStyle}>転送</Button>
              <Button sx={buttonStyle}>再送</Button>
              <Button sx={buttonStyle}>同一設通</Button>
              <Button sx={buttonStyle}>印刷画面</Button>
            </Box>
            {/* 第二行按钮 */}
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
              <Button sx={buttonStyle}>増成</Button>
              <Button sx={buttonStyle}>複写</Button>
              <Button sx={buttonStyle}>移動</Button>
              <Button sx={buttonStyle}>キャンセル</Button>
              <Button sx={{ ...buttonStyle, backgroundColor: '#ffcccc', '&:hover': { backgroundColor: '#ffbbbb' } }}>
                削除
              </Button>
              <Typography variant="body2" sx={{ ml: 2, color: '#666' }}>
                処理項目を選択してください。
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* 数据表格 */}
        <Card sx={{ flex: 1, borderRadius: 1, overflow: 'hidden' }}>
          <TableContainer component={Paper} sx={{ maxHeight: 'calc(100vh - 350px)' }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 50 }}>項番</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 100 }}>設通No.</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 60 }} align="center">チェック</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 70 }}>ステータス</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 30 }} align="center">手</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 30 }} align="center"></TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 40 }} align="center">データ</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 30 }} align="center">図</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 40 }} align="center">添付</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 30 }} align="center">大</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 80 }}>手配担当</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 150 }}>設計通知件名</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 30 }} align="center">設</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 80 }}>設計担当者</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 50 }}>TEL</TableCell>
                  <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.75rem', py: 1, minWidth: 30 }} align="center">現</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tableData.map((row, index) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      '&:nth-of-type(odd)': { backgroundColor: '#fafafa' },
                      '&:hover': { backgroundColor: '#e3f2fd' }
                    }}
                  >
                    <TableCell sx={{ fontSize: '0.75rem', py: 0.75 }}>{index + 1}</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', py: 0.75, color: '#1976d2', cursor: 'pointer' }}>{row.settsuNo}</TableCell>
                    <TableCell align="center" sx={{ py: 0.25 }}>
                      <Checkbox size="small" sx={{ p: 0 }} />
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.status}</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.te}</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.blank}</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.data}</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.zu}</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.tenpu}</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.75, color: row.dai ? '#d32f2f' : 'inherit', fontWeight: row.dai ? 600 : 400 }}>{row.dai}</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.tantosha}</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.kenmei}</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.setsu}</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.sekkei}</TableCell>
                    <TableCell sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.tel}</TableCell>
                    <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.75 }}>{row.gen}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* 底部 - 件数和分页 */}
        <Card sx={{ borderRadius: 1 }}>
          <CardContent sx={{ py: 1.5, px: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              該当件数：<strong>{totalCount}</strong>件
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Button size="small" sx={buttonStyle}>最初のページ</Button>
              <Button size="small" sx={buttonStyle}>前へ</Button>
              <Button size="small" sx={buttonStyle}>後へ</Button>
              <Button size="small" sx={buttonStyle}>最後のページ</Button>
              <Box sx={{ width: 16 }} />
              <Button size="small" sx={buttonStyle}>チェッククリア</Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default MainSystem;
