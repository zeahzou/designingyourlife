import { Activity } from '../types/activity';

/**
 * 将活动数据导出为CSV文件
 * @param activities 活动数据数组
 */
export function exportActivitiesToCSV(activities: Activity[]): void {
  if (activities.length === 0) {
    alert('暂无数据可导出');
    return;
  }

  // CSV表头（中文字段名）
  const headers = ['活动名称', '记录时间', '能量值', '投入度', '备注'];
  
  // 构建CSV内容
  const csvRows: string[] = [];
  
  // 添加表头
  csvRows.push(headers.join(','));
  
  // 添加数据行
  activities.forEach((activity) => {
    const row = [
      escapeCSVField(activity.name),
      formatDate(activity.date),
      activity.energyLevel.toString(),
      activity.engagement.toString(),
      escapeCSVField(activity.notes || ''),
    ];
    csvRows.push(row.join(','));
  });
  
  // 生成CSV字符串（添加BOM以支持Excel正确识别中文）
  const BOM = '\uFEFF';
  const csvContent = BOM + csvRows.join('\n');
  
  // 创建Blob并下载
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  // 创建下载链接
  const link = document.createElement('a');
  link.href = url;
  link.download = `活动记录_${getExportFileName()}.csv`;
  
  // 触发下载
  document.body.appendChild(link);
  link.click();
  
  // 清理
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * 转义CSV字段中的特殊字符
 * @param field 字段值
 * @returns 转义后的字段值
 */
function escapeCSVField(field: string): string {
  // 如果字段包含逗号、双引号或换行符，需要用双引号包裹
  if (field.includes(',') || field.includes('"') || field.includes('\n')) {
    // 双引号需要转义为两个双引号
    return `"${field.replace(/"/g, '""')}"`;
  }
  return field;
}

/**
 * 格式化日期为本地时间字符串
 * @param dateString ISO日期字符串
 * @returns 格式化后的日期字符串
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * 生成导出文件名中的时间戳
 * @returns 格式化的时间戳字符串
 */
function getExportFileName(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hour = String(now.getHours()).padStart(2, '0');
  const minute = String(now.getMinutes()).padStart(2, '0');
  return `${year}${month}${day}_${hour}${minute}`;
}
