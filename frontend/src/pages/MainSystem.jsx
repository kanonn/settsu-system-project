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
  Snackbar,
  Alert
} from '@mui/material';

const MainSystem = () => {
  // 左侧搜索条件的状态
  const [displayTarget, setDisplayTarget] = useState('all');
  const [displayRange, setDisplayRange] = useState('self');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [displayType, setDisplayType] = useState('settsu_no');
  const [displayCount, setDisplayCount] = useState('50');

  // 弹出消息状态
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: ''
  });

  // 按钮点击处理
  const handleButtonClick = (buttonName) => {
    setSnackbar({
      open: true,
      message: `${buttonName}が押下されました`
    });
  };

  // 关闭消息
  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // 表格数据（示例） - 24列
  const [tableData] = useState([
    {
      id: 1,
      settsuNo: 'ST-2024-001',
      check: false,
      status: '未受付',
      haibiBushoCode: 'V2',
      shisakuKinkyu: '★',
      dataUmu: '有',
      zumenMaisu: '3',
      tenpuBesshiMaisu: '2',
      oobanTenpuMaisu: '1',
      haibaiTantosha: '山田太郎',
      sekkeiTsuchiKenmei: '試作品A設計変更についての通知',
      settanKa: '技術1課',
      sekkeiTantosha: '佐藤花子',
      tel: '1234',
      genTantosha: '鈴木一郎',
      shoriKekka: '完了',
      memo: 'メモ内容1',
      releaseDate: '2024/01/10',
      uketsukeDate: '2024/01/11',
      haishinDate: '2024/01/12',
      saisouDate: '',
      shoriNichiji: '2024/01/15 10:30',
      hanVersion: 'A01'
    },
    {
      id: 2,
      settsuNo: 'ST-2024-002',
      check: false,
      status: '作成中',
      haibiBushoCode: 'V3',
      shisakuKinkyu: '',
      dataUmu: '有',
      zumenMaisu: '5',
      tenpuBesshiMaisu: '0',
      oobanTenpuMaisu: '0',
      haibaiTantosha: '鈴木一郎',
      sekkeiTsuchiKenmei: '新規部品試作依頼の件',
      settanKa: '製造2課',
      sekkeiTantosha: '田中次郎',
      tel: '5678',
      genTantosha: '高橋三郎',
      shoriKekka: '処理中',
      memo: '',
      releaseDate: '2024/01/12',
      uketsukeDate: '2024/01/13',
      haishinDate: '',
      saisouDate: '',
      shoriNichiji: '',
      hanVersion: 'A01'
    },
    {
      id: 3,
      settsuNo: 'ST-2024-003',
      check: false,
      status: '配信済',
      haibiBushoCode: 'V2',
      shisakuKinkyu: '★',
      dataUmu: '',
      zumenMaisu: '2',
      tenpuBesshiMaisu: '1',
      oobanTenpuMaisu: '0',
      haibaiTantosha: '高橋三郎',
      sekkeiTsuchiKenmei: '材料変更検討報告書',
      settanKa: '技術1課',
      sekkeiTantosha: '伊藤美咲',
      tel: '9012',
      genTantosha: '渡辺四郎',
      shoriKekka: '完了',
      memo: '重要案件',
      releaseDate: '2024/01/08',
      uketsukeDate: '2024/01/09',
      haishinDate: '2024/01/10',
      saisouDate: '',
      shoriNichiji: '2024/01/11 14:20',
      hanVersion: 'B02'
    },
    {
      id: 4,
      settsuNo: 'ST-2024-004',
      check: false,
      status: '再送済',
      haibiBushoCode: 'V1',
      shisakuKinkyu: '',
      dataUmu: '有',
      zumenMaisu: '1',
      tenpuBesshiMaisu: '3',
      oobanTenpuMaisu: '2',
      haibaiTantosha: '渡辺四郎',
      sekkeiTsuchiKenmei: '量産移行準備作業指示',
      settanKa: '製造1課',
      sekkeiTantosha: '小林健太',
      tel: '3456',
      genTantosha: '中村五郎',
      shoriKekka: '再送完了',
      memo: '再送対応済み',
      releaseDate: '2024/01/05',
      uketsukeDate: '2024/01/06',
      haishinDate: '2024/01/07',
      saisouDate: '2024/01/14',
      shoriNichiji: '2024/01/14 16:45',
      hanVersion: 'A01'
    },
    {
      id: 5,
      settsuNo: 'ST-2024-005',
      check: false,
      status: '未受付',
      haibiBushoCode: 'V2',
      shisakuKinkyu: '★',
      dataUmu: '有',
      zumenMaisu: '4',
      tenpuBesshiMaisu: '2',
      oobanTenpuMaisu: '1',
      haibaiTantosha: '中村五郎',
      sekkeiTsuchiKenmei: '品質改善対応についての依頼',
      settanKa: '技術2課',
      sekkeiTantosha: '加藤裕子',
      tel: '7890',
      genTantosha: '山田太郎',
      shoriKekka: '',
      memo: '優先対応',
      releaseDate: '2024/01/15',
      uketsukeDate: '',
      haishinDate: '',
      saisouDate: '',
      shoriNichiji: '',
      hanVersion: 'A01'
    },
  ]);

  const totalCount = tableData.length;

  // 按钮样式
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
    '&:active': {
      boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.2)',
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

  // 固定列宽度
  const col1Width = 50;  // 項番
  const col2Width = 110; // 設通No.
  const fixedColumnsWidth = col1Width + col2Width;

  return (
    <Box sx={{ 
      display: 'flex', 
      gap: 2, 
      p: 2, 
      backgroundColor: '#f0f0f0', 
      height: '100vh',
      overflow: 'hidden' // 防止整个页面滚动
    }}>
      {/* 左侧 - 処理メニュー */}
      <Card sx={{ width: 280, flexShrink: 0, borderRadius: 1, overflow: 'auto' }}>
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
            onClick={() => handleButtonClick('表示更新')}
          >
            表示更新
          </Button>
        </CardContent>
      </Card>

      {/* 右侧 - 主内容区 */}
      <Box sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 2, 
        minWidth: 0,
        overflow: 'hidden' // 防止右侧区域滚动
      }}>
        {/* 标题栏 */}
        <Card sx={{ borderRadius: 1, flexShrink: 0 }}>
          <CardContent sx={{ py: 1.5, px: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1976d2' }}>
              試作設通電子化システム
            </Typography>
            <Button
              variant="outlined"
              size="small"
              sx={{ borderRadius: 1 }}
              onClick={() => handleButtonClick('Q&A')}
            >
              Q&A
            </Button>
          </CardContent>
        </Card>

        {/* 操作按钮区域 */}
        <Card sx={{ borderRadius: 1, flexShrink: 0 }}>
          <CardContent sx={{ py: 1.5, px: 2 }}>
            {/* 第一行按钮 */}
            <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('受付')}>受付</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('手配起動')}>手配起動</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('2次配伝')}>2次配伝</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('作業指示')}>作業指示</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('配信')}>配信</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('転送')}>転送</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('再送')}>再送</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('同一設通')}>同一設通</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('印刷画面')}>印刷画面</Button>
            </Box>
            {/* 第二行按钮 */}
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('増成')}>増成</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('複写')}>複写</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('移動')}>移動</Button>
              <Button sx={buttonStyle} onClick={() => handleButtonClick('キャンセル')}>キャンセル</Button>
              <Button
                sx={{ ...buttonStyle, backgroundColor: '#ffcccc', '&:hover': { backgroundColor: '#ffbbbb' } }}
                onClick={() => handleButtonClick('削除')}
              >
                削除
              </Button>
              <Typography variant="body2" sx={{ ml: 2, color: '#666' }}>
                処理項目を選択してください。
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* 数据表格 - 只有表格内部滚动 */}
        <Card sx={{ 
          flex: 1, 
          borderRadius: 1, 
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0 // 重要：允许flex子项收缩
        }}>
          <Box sx={{ 
            flex: 1, 
            overflow: 'hidden',
            position: 'relative',
            minHeight: 0
          }}>
            <TableContainer
              sx={{
                height: '100%',
                overflow: 'auto', // 表格容器内部滚动
                '&::-webkit-scrollbar': {
                  height: 12,
                  width: 12
                },
                '&::-webkit-scrollbar-track': {
                  backgroundColor: '#f1f1f1'
                },
                '&::-webkit-scrollbar-thumb': {
                  backgroundColor: '#888',
                  borderRadius: 6,
                  '&:hover': {
                    backgroundColor: '#555'
                  }
                }
              }}
            >
              <Table stickyHeader size="small" sx={{ minWidth: 2200 }}>
                <TableHead>
                  <TableRow>
                    {/* 固定列 - 項番 */}
                    <TableCell sx={{
                      fontWeight: 600,
                      backgroundColor: '#bbdefb',
                      fontSize: '0.7rem',
                      py: 0.75,
                      px: 1,
                      whiteSpace: 'nowrap',
                      borderRight: '2px solid #1976d2',
                      position: 'sticky',
                      left: 0,
                      top: 0,
                      zIndex: 3,
                      minWidth: col1Width,
                      maxWidth: col1Width
                    }}>項番</TableCell>
                    {/* 固定列 - 設通No. */}
                    <TableCell sx={{
                      fontWeight: 600,
                      backgroundColor: '#bbdefb',
                      fontSize: '0.7rem',
                      py: 0.75,
                      px: 1,
                      whiteSpace: 'nowrap',
                      borderRight: '2px solid #1976d2',
                      position: 'sticky',
                      left: col1Width,
                      top: 0,
                      zIndex: 3,
                      minWidth: col2Width,
                      maxWidth: col2Width
                    }}>設通No.</TableCell>
                    {/* 可滚动列 */}
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 60 }} align="center">チェック</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 70 }}>ステータス</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 100 }}>手配部署コード</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 100 }} align="center">試作緊急マーク</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 80 }} align="center">データ有無</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 70 }} align="center">図面枚数</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 100 }} align="center">添付別紙枚数</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 120 }} align="center">大判添付別紙枚数</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 90 }}>手配担当者</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 200 }}>設計通知件名</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 80 }}>設担課</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 90 }}>設計担当者</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 60 }}>TEL</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 90 }}>現担当者</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 80 }}>処理結果</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 120 }}>メモ</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 100 }}>リリース日</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 90 }}>受付日</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 90 }}>配信日</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 90 }}>再送日</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', borderRight: '1px solid #ddd', minWidth: 130 }}>処理日時</TableCell>
                    <TableCell sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', fontSize: '0.7rem', py: 0.75, px: 1, whiteSpace: 'nowrap', minWidth: 60 }}>□版</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableData.map((row, index) => (
                    <TableRow
                      key={row.id}
                      hover
                      sx={{
                        '&:nth-of-type(odd)': { backgroundColor: '#fafafa' },
                        '&:hover': { backgroundColor: '#e3f2fd !important' },
                        '&:hover td': { backgroundColor: '#e3f2fd !important' }
                      }}
                    >
                      {/* 固定列 - 項番 */}
                      <TableCell sx={{
                        fontSize: '0.75rem',
                        py: 0.5,
                        px: 1,
                        whiteSpace: 'nowrap',
                        borderRight: '2px solid #1976d2',
                        position: 'sticky',
                        left: 0,
                        zIndex: 1,
                        backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa',
                        minWidth: col1Width,
                        maxWidth: col1Width
                      }}>
                        {index + 1}
                      </TableCell>
                      {/* 固定列 - 設通No. */}
                      <TableCell sx={{
                        fontSize: '0.75rem',
                        py: 0.5,
                        px: 1,
                        whiteSpace: 'nowrap',
                        borderRight: '2px solid #1976d2',
                        position: 'sticky',
                        left: col1Width,
                        zIndex: 1,
                        backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa',
                        color: '#1976d2',
                        cursor: 'pointer',
                        fontWeight: 500,
                        minWidth: col2Width,
                        maxWidth: col2Width,
                        '&:hover': {
                          textDecoration: 'underline'
                        }
                      }}
                        onClick={() => handleButtonClick(`設通No. ${row.settsuNo}`)}
                      >
                        {row.settsuNo}
                      </TableCell>
                      {/* 可滚动列 */}
                      <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.25, px: 1, borderRight: '1px solid #eee' }}>
                        <Checkbox size="small" sx={{ p: 0 }} />
                      </TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.status}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.haibiBushoCode}</TableCell>
                      <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee', color: '#d32f2f', fontWeight: 600 }}>{row.shisakuKinkyu}</TableCell>
                      <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.dataUmu}</TableCell>
                      <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.zumenMaisu}</TableCell>
                      <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.tenpuBesshiMaisu}</TableCell>
                      <TableCell align="center" sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.oobanTenpuMaisu}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.haibaiTantosha}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.sekkeiTsuchiKenmei}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.settanKa}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.sekkeiTantosha}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.tel}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.genTantosha}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.shoriKekka}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.memo}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.releaseDate}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.uketsukeDate}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.haishinDate}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.saisouDate}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1, borderRight: '1px solid #eee' }}>{row.shoriNichiji}</TableCell>
                      <TableCell sx={{ fontSize: '0.75rem', py: 0.5, px: 1 }}>{row.hanVersion}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Card>

        {/* 底部 - 件数和分页 */}
        <Card sx={{ borderRadius: 1, flexShrink: 0 }}>
          <CardContent sx={{ py: 1.5, px: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              該当件数：<strong>{totalCount}</strong>件
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Button size="small" sx={buttonStyle} onClick={() => handleButtonClick('最初のページ')}>最初のページ</Button>
              <Button size="small" sx={buttonStyle} onClick={() => handleButtonClick('前へ')}>前へ</Button>
              <Button size="small" sx={buttonStyle} onClick={() => handleButtonClick('後へ')}>後へ</Button>
              <Button size="small" sx={buttonStyle} onClick={() => handleButtonClick('最後のページ')}>最後のページ</Button>
              <Box sx={{ width: 16 }} />
              <Button size="small" sx={buttonStyle} onClick={() => handleButtonClick('チェッククリア')}>チェッククリア</Button>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* 弹出消息 */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="info"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default MainSystem;
