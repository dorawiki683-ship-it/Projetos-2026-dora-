package com.example.appcadastrp

import android.content.ContentValues
import android.content.Context
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper

//Neste arquivo vamos colocar as funçoes que lidam com o banco
class BancoHelper(context: Context): SQLiteOpenHelper(context,"Meu-Banco.db",null,1) {
    //Funçao que cria o banco de dados  sql
    override fun onCreate(db: SQLiteDatabase) {
        db.execSQL(
            //Aqui dentro fica a açao que quero executar no banco de dados
            "CREATE TABLE usuarios(" +
                    "id INTEGER PRIMARY KEY AUTOINCREMENT," +
                    "nome TEXT,email TEXT,celular TEXT)"
        )
    }

    override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {

    }
    fun salvar(nome: String, email: String, celular: String): Long {
        //Aqui iremos realizar  o registro das informaçoes natabela
        val valores = ContentValues()
        valores.put("nome", nome)
        valores.put("email", email)
        valores.put("celular", celular)

        return writableDatabase.insert("usuarios", null, valores)


    }
}
