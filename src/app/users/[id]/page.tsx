import { User } from "../../../interfaces";
import { sampleUserData } from "../../../utils/sample-data";
import Layout from "../../../components/Layout";
import ListDetail from "../../../components/ListDetail";

interface Props {
  params: { id: string };
}

export async function generateStaticParams() {
  return sampleUserData.map((user) => ({ id: user.id.toString() }));
}

export default async function UserDetailPage({ params }: Props) {
  const id = params.id;
  const item = sampleUserData.find((data) => data.id === Number(id));
  if (!item) {
    return (
      <Layout>
        <p>
          <span style={{ color: "red" }}>Error:</span> User not found
        </p>
      </Layout>
    );
  }
  return (
    <Layout>
      <ListDetail item={item} />
    </Layout>
  );
}
