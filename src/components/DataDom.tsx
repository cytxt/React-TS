import React, { useMemo } from "react";
import { Button, Tag, Table } from "antd";
import type { TableProps } from "antd";
import { MoreOutlined, DoubleRightOutlined, ClockCircleOutlined } from '@ant-design/icons';

import "./DataDom.css";
import styles from "./DataDom.module.css";
import { Props, StatusKeyEnum, StatusMapType, RowConfig, UserConfig, showImgBase64, ShowListConfig } from "../typeScript";

const DataDom: React.FC<Props> = ({ listData, statusData = "default", onShowIndexFun }) => {
  /* 左边距颜色 */
  const statusClass = useMemo(() => {
    /* 配置 */
    const statusMap: StatusMapType = {
      [StatusKeyEnum.Success]: styles.success,
      [StatusKeyEnum.Processing]: styles.processing,
      [StatusKeyEnum.Warning]: styles.warning,
    };
    return statusMap[statusData] || styles.default;
  }, [statusData]);

  /* 标题 */
  const statusLabel = useMemo(() => {
    /* 配置 */
    const statusMap: StatusMapType = {
      [StatusKeyEnum.Success]: "进行中",
      [StatusKeyEnum.Processing]: "暂停中",
      [StatusKeyEnum.Warning]: "未开始",
    };
    return statusMap[statusData] || "历史数据";
  }, [statusData]);

  /* 头像生成 */
  const getImgFun = (rowData: RowConfig, key: "creator" | "assistant") => {
    /* 获取对应数据 */
    const userList: UserConfig[] = rowData[key] || [];
    /* 有数据 */
    if (userList.length > 0) {
      /* 内容超出5个 */
      let user: UserConfig[] = [];
      let userOverflow: number = 0;
      /* 判断是否溢出 */
      if (userList.length > 5) {
        for (let i = 0; i < 5 - 1; i++) {
          user.push(userList[i]);
        }
        user.push({ name: `${ userList.length - 4 }`, avatar: "" });
        userOverflow = 1;
      } else {
        user = userList;
      }
      /* 返回内容 */
      return (
        user.map((item: UserConfig, userIndex: number) => {
          return (
            <div key={ userIndex } className="zdy-user-dom">
              <div className="zdy-user-img">
                {
                  item.avatar ? (
                    <img src={ item.avatar } alt={ item.name } />
                  ) : (
                    <div>{ (userOverflow === 1 && userIndex === user.length - 1) ? "+" : "" }{ item.name.charAt(0) }</div>
                  )
                }
              </div>
            </div>
          )
        })
      );
    } else {
      return "";
    }
  };

  /* 按钮生成 */
  const getButtonFun = () => {
    if (statusData === StatusKeyEnum.Success) {
      return <Button className="zdy-Button-1">进入直播</Button>;
    } else if (statusData === StatusKeyEnum.Processing) {
      return <Button className="zdy-Button-0">继续直播</Button>;
    } else if (statusData === StatusKeyEnum.Warning) {
      return <Button className="zdy-Button-0">开始直播</Button>;
    } else {
      return;
    }
  };

  /* 表格 配置 */
  const tableColumns: TableProps<ShowListConfig>["columns"] = [
    {
      dataIndex: "title",
      key: "title",
      minWidth: 150,
      ellipsis: {
        showTitle: true,
      },
      render: (text) => <div className="zdy-table-data1 zdy-table-nowrap">{text}</div>,
    },
    {
      dataIndex: "dataList",
      key: "dataList",
      minWidth: 400,
      render: (text) => <div className="zdy-table-data2 zdy-color-hui">
        <div className="zdy-table-data2-NoMargin">时间:</div>
        <ClockCircleOutlined />
        <div>{ text[0] }</div>
        <div>-</div>
        <ClockCircleOutlined />
        <div>{ text[1] }</div>
      </div>,
    },
    {
      dataIndex: "label",
      key: "label",
      minWidth: 200,
      ellipsis: {
        showTitle: true,
      },
      render: (text) => <div className="zdy-color-hui zdy-table-nowrap">{ text }</div>,
    },
    {
      dataIndex: "userName",
      key: "userName",
      minWidth: 200,
      ellipsis: {
        showTitle: true,
      },
      render: (text) => <div className="zdy-color-hui zdy-table-nowrap">{ text }</div>,
    },
  ];

  /* 有数据 */
  if (listData.length > 0) {
    return (
      <div>
        {/* 标题 */}
        <div className="zdy-margin-top zdy-font-family">{ statusLabel }</div>
        {
          /* 内容 */
          listData.map((rowData: RowConfig, rowIndex: number) => {
            /* 返回数据展示 */
            return (
              <div className={`${ styles.zdyDom } ${ statusClass }`} key={ rowIndex }>
                {/* 内容 */}
                <div className={`${ styles.dataDom } ${ statusLabel === "历史数据" ? styles.zdyFlexDom : "" } `}>
                  {/* 内容1 */}
                  <div className="zdy-data1">
                    {/* 展开按钮 */}
                    <div className={`${ statusLabel !== "历史数据" ? styles.zdyFlex0 : "" }`}>
                      {
                        statusLabel === "历史数据" && <div className={`${ styles.zdyShowImg } ${ rowData.showStatus !== true ? styles.zdyShowImgRotate : "" }`}>
                          <img src={ showImgBase64 } alt="" onClick={() => { onShowIndexFun && onShowIndexFun(rowIndex); } } />
                        </div>
                      }
                    </div>

                    {/* 主题 */}
                    <div>
                      <div>
                        { rowData?.tag1 && <Tag bordered={false} color="geekblue" className="zdy-tag1">{ rowData.tag1 }</Tag> }
                        { rowData?.tag2 && <Tag bordered={false} color="volcano" className="zdy-tag2">
                          <div className="zdy-point"></div>
                          <div>{ rowData.tag2 }</div>
                        </Tag> }
                      </div>
                      <div className="zdy-data1-2">
                        <div>{ rowData.title1 }</div>
                        { statusLabel !== "历史数据" && rowData.title2 && rowData.title2 !== "" && <DoubleRightOutlined className="zdy-color-hui zdy-margin-0-10" /> }
                        { statusLabel !== "历史数据" && rowData.title2 && rowData.title2 !== "" && <div>{ rowData.title2 }</div> }
                      </div>
                      <div className="zdy-data1-3 zdy-color-hui">
                        <div>
                          <div className="zdy-user-title">创建者</div>
                          <div className="zdy-user">{ getImgFun(rowData, "creator") }</div>
                        </div>
                        <div>
                          <div className="zdy-user-title">协作者</div>
                          <div className="zdy-user">{ getImgFun(rowData, "assistant") }</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {
                    /* 内容2 */
                    statusLabel === "历史数据" ? (
                      <div>{ rowData.dataStart } to { rowData.dataEnd }</div>
                    ) : (
                      <div>
                        <div>{ rowData.dataStart }</div>
                        <div>|</div>
                        <div>{ rowData.dataEnd }</div>
                      </div>
                    )
                  }

                  {/* 内容3 */}
                  <div>{ rowData.label }</div>

                  {/* 内容4 */}
                  <div>
                    { getButtonFun() }
                    <Button className="zdy-Button" icon={ <MoreOutlined /> } />
                  </div>
                </div>

                {
                  /* 详情内容 */
                  rowData.showStatus === true && (
                    <div className="zdy-table">
                      <Table<ShowListConfig>
                        columns={ tableColumns }
                        dataSource={ rowData.showList }
                        showHeader={ false }
                        pagination={ false }
                        tableLayout="auto"
                      />
                    </div>
                  )
                }
              </div>
            );
          })
        }
      </div>
    );
  } else {
    return (
      <div></div>
    );
  }
};

export default DataDom;