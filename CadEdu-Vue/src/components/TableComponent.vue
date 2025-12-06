<template>
    <div>
        <table class="table">
            <thead>
                <tr>
                    <th>{{ InfoCol1 }}</th>
                    <th>{{ InfoCol2 }}</th>
                    <th>{{ InfoCol3 }}</th>
                    <th></th>
                </tr>
            </thead>
            <tbody :id="TbodyId">
                <tr :data-id="DataId" value="" data-idisc=""></tr>
            </tbody>
        </table>
    </div>
</template>

<script>
export default{
    name: "TableComponent",

    props:{
        InfoCol1:{
            type: String
        },
        InfoCol2:{
            type: String
        },
        InfoCol3:{
            type: String
        },
        TbodyId:{
            type: String
        },
        DataId:{
            type: String
        }
    }
}
</script>

<style>
.table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  margin-left: 20px;
}

.table th {
  background-color: #f6eaf8;
  color: #552858;
  text-align: left;
  padding: 10px;
  font-size: 16px;
  font-weight: normal;
}

.table td {
  padding: 10px;
  border-bottom: 1px solid white;
  font-size: 14px;
}
</style>