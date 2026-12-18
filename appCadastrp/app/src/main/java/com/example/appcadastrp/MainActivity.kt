package com.example.appcadastrp

import android.os.Bundle
import android.view.View
import android.widget.EditText
import android.widget.Toast
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : AppCompatActivity() {

    private lateinit var banco: BancoHelper

    private lateinit var edtNome: EditText

    private lateinit var edtEmail: EditText

    private lateinit var edtCelular: EditText


    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_main)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        banco = BancoHelper(this)
        edtNome = findViewById<EditText>(R.id.edtNome)
        edtEmail = findViewById<EditText>(R.id.edtEmail)
        edtCelular = findViewById<EditText>(R.id.edtCelular)
    }

   fun salvarCadastro(view: View) {
        //1.Pega os valores dos inputs(igual já faziamos)
        val nome = edtNome.text.toString()
        val email = edtEmail.text.toString()
        val celular = edtCelular.text.toString()

        //2. Grava no banco
        val id = banco.salvar(nome, email, celular)

        //3.Avisa que deu certo
        Toast.makeText(this, "Salvo! id = $id", Toast.LENGTH_SHORT).show()


    }
}
