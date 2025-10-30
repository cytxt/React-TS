import React, { useState, useRef, useCallback, useEffect } from "react";
import "./Home.css";
import { Input } from "antd";
import { SearchOutlined } from '@ant-design/icons';

import { RowConfig, defaultDataList, StatusKeyEnum } from "../typeScript";
import DataDom from "../components/DataDom";

/* 防抖 */
const useDebounceFun = (func: Function, delay: number = 0) => {
  let timeOut = useRef<NodeJS.Timeout | null>(null);
  return useCallback((...args: any[]) => {
    if (timeOut.current) clearTimeout(timeOut.current);
    timeOut.current = setTimeout(() => {
      func && func(...args);
    }, delay);
  }, [func, delay]);
};

const Home: React.FC = () => {
  const [listData, setListData] = useState<RowConfig[]>([]);
  /* 不同内容展示 */
  const [successData, setSuccessData] = useState<RowConfig[]>([]);
  const [processingData, setProcessingData] = useState<RowConfig[]>([]);
  const [warningData, setWarningData] = useState<RowConfig[]>([]);
  const [defaultData, setDefaultData] = useState<RowConfig[]>([]);

  /* 初始化 获取 总数据 */
  useEffect(() => {
    setListData(defaultDataList);
  }, []);

  /* 监控 -- 总数据 是否有变化 */
  useEffect(() => {
    setSuccessData(listData.filter((item: RowConfig) => item.status === StatusKeyEnum.Success));
    setProcessingData(listData.filter((item: RowConfig) => item.status === StatusKeyEnum.Processing));
    setWarningData(listData.filter((item: RowConfig) => item.status === StatusKeyEnum.Warning));
    const getDefaultData = listData.filter((item: RowConfig) => item.status !== StatusKeyEnum.Success && item.status !== StatusKeyEnum.Processing && item.status !==  StatusKeyEnum.Warning);
    getDefaultData.forEach((item: RowConfig) => {
      item.showStatus = false;
    });
    setDefaultData(getDefaultData);
  }, [listData]);

  useEffect(() => {
    console.log("defaultData", defaultData);
  }, [defaultData])

  /* 初始化 输入框 */
  const [valueInput, setValueInput] = useState<string>("");

  /* 封装事件 */
  const valueInputDebounce = useDebounceFun((event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    console.log(newValue);
    setValueInput(newValue);
  }, 500);

  /* 输入框 -- 事件 */
  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    valueInputDebounce(event);
  };

  /* 递归 */
  const recursionFunction = (obj: any) => {
    let o: any = Array.isArray(obj) ? [] : {};
    if (obj && typeof obj === "object") {
        for (var key in obj) {
            if (obj[key] && typeof obj[key] === "object") {
                o[key] = recursionFunction(obj[key]);
            } else {
                o[key] = obj[key];
            }
        }
    }
    return o;
  };

  /* 展示详情 */
  const onShowIndexFuncion = (rowIndex: number) => {
    console.log("rowIndex", rowIndex);
    /* 获取旧数据 */
    const oldData = recursionFunction(defaultData);
    /* 修改状态 */
    oldData[rowIndex].showStatus = !oldData[rowIndex].showStatus;
    /* 修改数据 */
    setDefaultData(oldData);
  };

  return (
    <div className="Home">
      {/* 居中 */}
      <div className="zdy-center">
        {/* 头部搜索内容 */}
        <div className="zdy-header">
          {/* 左侧内容 */}
          <div className="zdy-font-family">我的座谈会({ listData.length })</div>

          {/* 右侧输入框 */}
          <Input
            className="zdy-header-input"
            prefix={ <SearchOutlined style={{ color: "rgba(0,0,0,.25)" }} /> }
            placeholder="请输入关键词"
            defaultValue={ valueInput }
            onChange={ onChange }
            allowClear
          />
        </div>

        {/* 进行中 */}
        <DataDom
          listData={ successData }
          statusData="success"
        />

        {/* 暂停中 */}
        <DataDom
          listData={ processingData }
          statusData="processing"
        />

        {/* 未开始 */}
        <DataDom
          listData={ warningData }
          statusData="warning"
        />

        {/* 历史数据 */}
        <DataDom
          listData={ defaultData }
          onShowIndexFun={ onShowIndexFuncion }
        />
      </div>
    </div>
  );
};

export default Home;