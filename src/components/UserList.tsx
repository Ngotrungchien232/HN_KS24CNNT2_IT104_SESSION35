import React from "react";
import { Card, List, Space, Typography } from "antd";
import { HeartOutlined, HeartFilled } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../hooks/ReduxHooks";
import { toggleFavorite, resetAllFavorites } from "../slices/usersSlice";

function UserList() {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.users.items);

  return (
    <Card title="List Favorites User">
      <List
        dataSource={users}
        renderItem={(user) => (
          <List.Item>
            <List.Item.Meta
              title={
                <Space>
                  <Typography.Text strong>UserName:</Typography.Text>
                  <span>{user.userName}</span>
                </Space>
              }
              description={
                <Space>
                  <Typography.Text>Favorites:</Typography.Text>
                  {user.isFavorited ? (
                    <HeartFilled
                      style={{
                        color: "#ff4d4f",
                        fontSize: 16,
                        cursor: "pointer",
                      }}
                      onClick={() => dispatch(toggleFavorite(user.id))}
                    />
                  ) : (
                    <HeartOutlined
                      style={{
                        color: "#ff4d4f",
                        fontSize: 16,
                        cursor: "pointer",
                      }}
                      onClick={() => dispatch(toggleFavorite(user.id))}
                    />
                  )}
                </Space>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  );
}

export default UserList;
